#!/usr/bin/env python3
"""Gate a new batch against CRITERIA.md before it is published.

  python3 scripts/check_batch.py 2026-10-05-weekly

Checks, per pick: symbol is in the market snapshot; refPrice/refDate equal the
snapshot's last close; every hard check passes; levels are no wider than the
rule-based ones and reward:risk meets the minimum; buy zone brackets the close;
3 reasons, 4 data rows, 3 sources, a watch note. Per market: at most 5 picks,
at most 2 per sector, at most 2 High risk; Plan B limits (CRITERIA.md section 9) and the
Chart-only ranking (section 10).
Exits non-zero if anything fails,
so a routine can't publish a batch that breaks the rules.
"""
from __future__ import annotations

import sys
from collections import Counter

from marketlib import (CHART_COUNT, DATA, HORIZONS, MAX_PICKS, RULES_SINCE, SI_MIN, chart_ranking, chart_score, checks, levels,
                       load_market, load_scores, market_of, read_assigned, si_of)


# Sections 10-12 (SI Score gate, daily cap of 3, Plan B retired, pullback ranking) apply to
# batches dated from RULES_SINCE on; older batches are checked against the rules of their day.
SI_SINCE = RULES_SINCE


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    batch_id = sys.argv[1]
    picks = read_assigned(DATA / "picks.js", "window.PICKS = ")
    batch = next((b for b in picks["batches"] if b["id"] == batch_id), None)
    if not batch:
        print(f"FAIL: batch {batch_id} not found in data/picks.js")
        return 1
    horizon = batch.get("horizon", "monthly")
    rules = HORIZONS[horizon]
    market = load_market()
    stocks = market.get("stocks", {})
    latest = dict(market.get("latestSession") or {})
    for mk, bm in market.get("benchmarks", {}).items():
        latest[mk] = max(latest.get(mk, ""), (bm or {}).get("date") or "")
    for t, m in stocks.items():
        latest[market_of(t)] = max(latest.get(market_of(t), ""), m.get("date", ""))
    problems: list[str] = []

    # Weekly/monthly lists are fixed for their whole window (CRITERIA.md section 6):
    # no new list while an earlier one of the same horizon is still running.
    if horizon in ("weekly", "monthly"):
        for b in picks["batches"]:
            if (b is not batch and (b.get("horizon") or "monthly") == horizon and not b.get("superseded")
                    and b["date"] < batch["date"] < b["expires"]):
                problems.append(f"{batch_id}: the {horizon} list {b['id']} is still running until {b['expires']}; "
                                f"publish the next {horizon} list after it expires")

    for p in batch["picks"]:
        t, mk = p["yahoo"], market_of(p["yahoo"])
        tag = f"{mk} {p['symbol']}"
        m = stocks.get(t)
        if not m:
            problems.append(f"{tag}: not in data/market.js (unknown or illiquid symbol)")
            continue
        if m.get("styleOnly"):
            problems.append(f"{tag}: outside the trading universe (Nifty 500 extra, priced for the style lists only)")
        if not p.get("verified") and m["date"] < latest.get(mk, ""):
            problems.append(f"{tag}: stale price: snapshot close is from {m['date']} but {mk}'s latest session is "
                            f"{latest[mk]}; wait for the next Market data run or choose another stock")
        if abs(p["refPrice"] - m["close"]) > 0.011 or p.get("refDate") != m["date"]:
            problems.append(f"{tag}: refPrice/refDate {p['refPrice']} {p.get('refDate')} must equal snapshot close "
                            f"{m['close']} {m['date']}")
        for c in checks(m, horizon, mk, p):
            if not c["pass"]:
                problems.append(f"{tag}: fails '{c['name']}' ({c['detail']})")
        lv = levels(m, horizon, mk)
        if p["stop"] < lv["stop"] - 0.011:
            problems.append(f"{tag}: stop {p['stop']} is wider than the rule-based {lv['stop']}")
        if p["target"] > lv["target"] + 0.011:
            problems.append(f"{tag}: target {p['target']} is above the rule-based {lv['target']}")
        if not (p["buyLow"] <= p["refPrice"] <= p["buyHigh"]):
            problems.append(f"{tag}: buy zone {p['buyLow']}-{p['buyHigh']} doesn't contain the close {p['refPrice']}")
        mid = (p["buyLow"] + p["buyHigh"]) / 2
        rr = (p["target"] - mid) / (mid - p["stop"]) if mid > p["stop"] else 0
        if rr < rules["min_rr"] - 0.05:
            problems.append(f"{tag}: reward:risk {rr:.2f} below {rules['min_rr']}")
        chart = p.get("planB") and p.get("planBBasis") == "chart"
        # Chart-only picks rest on price data, so one source (the quote page) is enough.
        for key, n in (("reasons", 3), ("data", 4), ("sources", 1 if chart else 3)):
            if len(p.get(key, [])) < n:
                problems.append(f"{tag}: needs {n} {key}, has {len(p.get(key, []))}")
        if not p.get("watch") or not p.get("thesis"):
            problems.append(f"{tag}: missing thesis or watch note")
        if p.get("risk") not in ("Low", "Low–Medium", "Medium", "High"):
            problems.append(f"{tag}: risk must be Low, Low–Medium, Medium or High")
        # CRITERIA.md section 11: no junk. Every pick needs a minimum SI Score.
        scores = load_scores()
        if scores and batch["date"] >= SI_SINCE:
            si = si_of(scores, t)
            if si is None:
                problems.append(f"{tag}: no SI Score (not enough data to rate it); choose a rated stock")
            elif si < SI_MIN[horizon]:
                problems.append(f"{tag}: SI Score {si} is below the {horizon} minimum {SI_MIN[horizon]}")
        if p.get("planB") and p.get("planBBasis") != "chart" and batch["date"] >= SI_SINCE:
            problems.append(f"{tag}: Plan B (sector/setup/older-catalyst) is retired (CRITERIA.md section 9); "
                            "use the Chart-only list instead")

    for mk in ("US", "IN"):
        lst = [p for p in batch["picks"] if p["market"] == mk]
        # CRITERIA.md section 10: every open market gets a daily list. Only an exchange
        # holiday (context.<mk>.closed = true) may leave a market without picks.
        if horizon == "daily" and not lst and not ((batch.get("context") or {}).get(mk) or {}).get("closed"):
            ranked = chart_ranking(market, mk, batch["date"] >= SI_SINCE)[:CHART_COUNT]
            problems.append(f"{mk}: no daily picks. Every open market needs a list: if no standard or Plan B list "
                            f"qualifies, publish the Chart-only top {CHART_COUNT} ({', '.join(ranked) or 'ranking empty'}; "
                            f"see levels.py daily --chart {mk}). If {mk} is closed today, set context.{mk}.closed = true")
        cap_n = MAX_PICKS[horizon] if batch["date"] >= SI_SINCE else 5
        if len(lst) > cap_n:
            problems.append(f"{mk}: {len(lst)} picks (max {cap_n} for {horizon} lists)")
        for sector, n in Counter(p.get("sector", "").split("/")[0].strip() for p in lst).items():
            if n > 2:
                problems.append(f"{mk}: {n} picks in sector '{sector}' (max 2)")
        if sum(p.get("risk") == "High" for p in lst) > 2:
            problems.append(f"{mk}: more than 2 High-risk picks")
        # Plan B (CRITERIA.md section 9) and Chart-only (section 10): daily only, never mixed with standard picks.
        plan_b = [p for p in lst if p.get("planB")]
        if plan_b:
            regime = (market.get("benchmarks", {}).get(mk) or {}).get("regime")
            cap = 3 if regime == "risk-off" else 5
            if horizon != "daily":
                problems.append(f"{mk}: Plan B / Chart-only picks are allowed only in daily lists")
            if len(plan_b) != len(lst):
                problems.append(f"{mk}: Plan B / Chart-only picks can't be mixed with standard picks for the same market")
            chart = [p for p in plan_b if p.get("planBBasis") == "chart"]
            if chart and len(chart) != len(plan_b):
                problems.append(f"{mk}: a Chart-only list can't be mixed with other Plan B picks")
            if chart:
                # Section 10: exactly the top-ranked stocks, skipping only those named in
                # context.<mk>.chartSkipped with a reason (earnings, surveillance list, sector cap).
                skipped = ((batch.get("context") or {}).get(mk) or {}).get("chartSkipped") or {}
                ranking = [t for t in chart_ranking(market, mk, batch["date"] >= SI_SINCE) if t not in skipped]
                expect = ranking[:CHART_COUNT]
                got = [p["yahoo"] for p in chart]
                if sorted(got) != sorted(expect):
                    top = ", ".join(f"{t} ({chart_score(stocks[t], batch['date'] >= SI_SINCE)})" for t in ranking[:6])
                    problems.append(f"{mk}: Chart-only picks must be the top {len(expect)} by chart score after skips; "
                                    f"expected {', '.join(expect) or 'none'}, got {', '.join(got)}. Ranking: {top}")
                for t, why in skipped.items():
                    if not str(why).strip():
                        problems.append(f"{mk}: chartSkipped {t} needs a reason")
                for p in chart:
                    tag = f"{mk} {p['symbol']} (Chart-only)"
                    if p.get("risk") not in ("Medium", "High"):
                        problems.append(f"{tag}: risk must be at least Medium")
                    if not str(p.get("thesis", "")).startswith("Chart-only"):
                        problems.append(f"{tag}: thesis must start with 'Chart-only'")
                continue
            # At least 3 Plan B picks, unless the daily screen has fewer stocks meeting the Plan B limits.
            pool = [t for t in market.get("screen", {}).get(mk, {}).get("daily", [])
                    if (stocks.get(t) or {}).get("extAtr") is not None and stocks[t]["extAtr"] <= 1.0
                    and (stocks[t].get("rs3m") or 0) > 0]
            need = 3
            if len(plan_b) < need:
                problems.append(f"{mk}: {len(plan_b)} Plan B picks; at least {need} required "
                                f"({len(pool)} screen stocks meet the Plan B limits: {', '.join(pool[:8])}). "
                                "If fewer than 3 can be published, use a Chart-only list instead (section 10)")
            if len(plan_b) > cap:
                problems.append(f"{mk}: {len(plan_b)} Plan B picks (max {cap} in {regime or 'this'} regime)")
            for p in plan_b:
                tag, m = f"{mk} {p['symbol']} (Plan B)", stocks.get(p["yahoo"]) or {}
                if p.get("planBBasis") not in ("sector", "setup", "older-catalyst"):
                    problems.append(f"{tag}: planBBasis must be sector, setup, older-catalyst or chart")
                if p.get("risk") not in ("Medium", "High"):
                    problems.append(f"{tag}: risk must be at least Medium")
                if m.get("extAtr") is None or m["extAtr"] > 1.0:
                    problems.append(f"{tag}: entry must be within 1 ATR above the 20-day avg (is {m.get('extAtr')})")
                if m.get("rs3m") is None or m["rs3m"] <= 0:
                    problems.append(f"{tag}: 3-month relative strength must be > 0 (is {m.get('rs3m')})")
                if p.get("planBBasis") == "setup" and ((m.get("rs3m") or 0) < 10 or not m.get("sma50Rising")):
                    problems.append(f"{tag}: 'setup' basis needs 3-month RS >= +10 and a rising 50-day avg")

    if problems:
        print(f"FAIL: {batch_id} breaks CRITERIA.md:")
        for x in problems:
            print("  -", x)
        return 1
    print(f"PASS: {batch_id} meets every automated CRITERIA.md check "
          f"({len(batch['picks'])} picks). Now do the manual self-check in CRITERIA.md section 8.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
