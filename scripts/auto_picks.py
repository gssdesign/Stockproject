#!/usr/bin/env python3
"""Free automatic daily list (CRITERIA.md section 10), no Claude needed.

  python3 scripts/auto_picks.py            # publish today's list if nobody has
  python3 scripts/auto_picks.py --dry-run  # print it, change nothing

Run by the "Auto picks" GitHub Action every weekday morning (IST), after the
Claude research routine's slot. If a daily batch for today already exists
(the routine ran), it does nothing. Otherwise it publishes the Chart-only top 3
for each open market: the fixed momentum ranking from marketlib.chart_ranking,
skipping only stocks that report earnings today or would be a third pick from
one sector. There's no news research, so these are the lowest-conviction picks
on the site. Closed markets (data/holidays.json) get context.<mk>.closed = true.
The batch must pass check_batch.py or nothing is written.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import subprocess
import sys
from collections import Counter
from zoneinfo import ZoneInfo

from marketlib import CHART_COUNT, DATA, RULES_SINCE, chart_ranking, levels, load_market, read_assigned

PICKS_JS = DATA / "picks.js"
MARKER = "window.PICKS = "
INDEX = {"US": ("^GSPC", "S&P 500"), "IN": ("^NSEI", "Nifty 50")}
CUR = {"US": "$", "IN": "₹"}


def money(v: float, mk: str) -> str:
    return f"{CUR[mk]}{v:,.2f}"


def earnings_today(symbol: str, day: str) -> bool:
    """True if Yahoo lists an earnings date on `day` (best effort: no data = False)."""
    try:
        import yfinance as yf
        cal = yf.Ticker(symbol).calendar
        dates = cal.get("Earnings Date", []) if isinstance(cal, dict) else []
        return any(str(d)[:10] == day for d in dates)
    except Exception:
        return False


def prev_session(day: dt.date, closed: set[str]) -> str:
    d = day - dt.timedelta(days=1)
    while d.weekday() >= 5 or d.isoformat() in closed:
        d -= dt.timedelta(days=1)
    return d.isoformat()


def build_pick(t: str, m: dict, mk: str, rank: int) -> dict:
    lv = levels(m, "daily", mk)
    idx = INDEX[mk][1]
    ext = m.get("extAtr") or 0.0
    md = m["date"][5:].replace("-", "/")
    if ext > 1.0:
        pos = f"{ext:.1f} ATR above its 20-day average ({money(m['sma20'], mk)}), stretched (the score penalises this)."
    else:
        pos = f"{ext:.1f} ATR above its 20-day average ({money(m['sma20'], mk)}), not stretched."
    return {
        "market": mk, "symbol": t.removesuffix(".NS"), "yahoo": t, "name": m.get("name") or t,
        "sector": m.get("sector") or "Other", "currency": "INR" if mk == "IN" else "USD",
        "refPrice": lv["refPrice"], "refDate": lv["refDate"],
        "buyLow": lv["buyLow"], "buyHigh": lv["buyHigh"], "target": lv["target"], "stop": lv["stop"],
        "risk": "Medium", "planB": True, "planBBasis": "chart",
        "thesis": (f"Chart-only: {'a leader on a pullback' if (m.get('changePct') or 0) < 0 else 'a calm leader'}, up {m['rs3m']:.0f} pts more than the {idx} over 3 months, "
                   f"{abs(m.get('fromHigh52') or 0):.0f}% off its 52-week high, {m.get('changePct', 0):+.1f}% yesterday "
                   f"(ranked #{rank} by the pullback score)."),
        "reasons": [
            f"Leader: {m['rs3m']:+.1f} pts vs the {idx} over 3 months, rising 50-day average "
            f"({money(m['sma50'], mk)}), {m.get('fromHigh52', 0):+.1f}% from its 52-week high.",
            (f"Pullback: closed {m.get('changePct', 0):+.1f}% on {m['date']} at {money(m['close'], mk)}; after a down day, "
             f"leaders have tended to bounce the next session (short-term reversal)." if (m.get('changePct') or 0) < 0 else
             f"Not chasing: closed {m.get('changePct', 0):+.1f}% on {m['date']} at {money(m['close'], mk)}, a quiet day; "
             f"the score prefers leaders that didn't just spike."),
            f"Position: {pos} Typical daily move {m.get('atrPct', 0):.1f}%.",
        ],
        "data": [[f"Close ({md})", money(m["close"], mk)], ["3-month vs index", f"{m['rs3m']:+.1f} pts"],
                 ["Yesterday", f"{m.get('changePct', 0):+.1f}%"], ["vs 20-day avg", f"{ext:+.1f} ATR"]],
        "watch": ("Chart-only, picked automatically: no news check was done, so look for company news before "
                  "buying, and size it small. Skip if it opens outside the buy zone."),
        "sources": [[f"Yahoo Finance – {m.get('name') or t} ({t}) quote", f"https://finance.yahoo.com/quote/{t}/"]],
    }


def context(mk: str, market: dict, closed: bool, skipped: dict) -> dict:
    sym, name = INDEX[mk]
    bm = (market.get("benchmarks") or {}).get(mk) or {}
    regime = (bm.get("regime") or "neutral").capitalize()
    close = bm.get("close")
    first = (f"{regime}: the {name} closed at {close:,.2f} on {bm.get('date')} ({bm.get('changePct', 0):+.1f}%).")
    ctx = {"benchmark": sym, "benchmarkName": name, "benchmarkRef": close}
    if closed:
        ctx.update(closed=True, summary=f"{first} The exchange is closed today for a holiday, so there is no list.")
        return ctx
    tuned = ((read_tuning().get("params") or {}).get("daily") or {}).get(mk) or {}
    extra = (" Learned rule in force: " + ", ".join(f"daily {k} {v}" for k, v in tuned.items()) + "."
             if tuned else "")
    nse = " NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run." if mk == "IN" else ""
    ctx["summary"] = (f"{first} This is an automatic Chart-only list (CRITERIA §10): no researched list was "
                      f"published today, so the free scheduled job lists the top {CHART_COUNT} of the pullback "
                      f"ranking with no news check. They are the lowest-conviction picks on the site.{nse}{extra}")
    ctx["chartSkipped"] = skipped
    return ctx


def read_tuning() -> dict:
    path = DATA / "tuning.js"
    try:
        return read_assigned(path, "window.TUNING = ") if path.exists() else {}
    except Exception:
        return {}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--date", help="override today's IST date (YYYY-MM-DD), for testing")
    args = ap.parse_args()

    today = dt.date.fromisoformat(args.date) if args.date else dt.datetime.now(ZoneInfo("Asia/Kolkata")).date()
    day = today.isoformat()
    if today.weekday() >= 5:
        print(f"{day} is a weekend: no daily list.")
        return 0
    text = PICKS_JS.read_text(encoding="utf-8")
    picks = read_assigned(PICKS_JS, MARKER)
    if any(b.get("horizon") == "daily" and b.get("date") == day and not b.get("superseded") for b in picks["batches"]):
        print(f"A daily list for {day} already exists: nothing to do.")
        return 0

    hol = json.loads((DATA / "holidays.json").read_text(encoding="utf-8"))
    market = load_market()
    stocks = market.get("stocks", {})
    latest = market.get("latestSession") or {}
    batch_ctx, batch_picks, names = {}, [], {}
    for mk in ("US", "IN"):
        closed_days = set(hol.get(mk, []))
        if day in closed_days:
            batch_ctx[mk] = context(mk, market, True, {})
            continue
        # The list is for today's session, priced off the last completed one. A stale
        # snapshot would publish yesterday's levels as today's: refuse instead.
        need = prev_session(today, closed_days)
        if (latest.get(mk) or "") < need:
            print(f"::warning::{mk} snapshot's latest session is {latest.get(mk)}, expected {need}: no list published.")
            return 0
        skipped, chosen, sectors = {}, [], Counter()
        for t in chart_ranking(market, mk, day >= RULES_SINCE):
            if len(chosen) == CHART_COUNT:
                break
            m = stocks[t]
            sector = (m.get("sector") or "Other").split("/")[0].strip()
            if sectors[sector] >= 2:
                skipped[t] = f"would be a third pick from {sector} (2-per-sector cap)"
                continue
            if not args.dry_run and earnings_today(t, day):
                skipped[t] = f"reports earnings on {day}"
                continue
            chosen.append(t)
            sectors[sector] += 1
        batch_ctx[mk] = context(mk, market, False, skipped)
        ranked = chart_ranking(market, mk, day >= RULES_SINCE)
        for t in chosen:
            batch_picks.append(build_pick(t, stocks[t], mk, ranked.index(t) + 1))
        names[mk] = [t.removesuffix(".NS") for t in chosen]

    batch = {
        "id": f"{day}-daily", "horizon": "daily", "date": day, "horizonDays": 1, "expires": day,
        "criteriaVersion": next((b.get("criteriaVersion") for b in picks["batches"] if b.get("criteriaVersion")),
                                "2026-09-30"),
        "auto": True, "context": batch_ctx, "picks": batch_picks,
        "marketSources": [[f"Yahoo Finance – {n} ({s}) quote", f"https://finance.yahoo.com/quote/{s.replace('^', '%5E')}/"]
                          for s, n in INDEX.values()],
    }
    lists = "; ".join(", ".join(v) for v in names.values() if v) or "no open market"
    message = f"Daily picks {day}: {lists} (Chart-only, automatic)"
    if args.dry_run:
        print(json.dumps(batch, indent=2, ensure_ascii=False))
        print(message)
        return 0

    picks["batches"].insert(0, batch)
    head = text[: text.index(MARKER)]
    PICKS_JS.write_text(head + MARKER + json.dumps(picks, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
    check = subprocess.run([sys.executable, str(DATA.parent / "scripts" / "check_batch.py"), batch["id"]])
    if check.returncode != 0:
        PICKS_JS.write_text(text, encoding="utf-8")  # never publish a batch that breaks the rules
        print("::error::automatic list failed check_batch.py; nothing published.")
        return 1
    print(message)
    out = os.environ.get("GITHUB_OUTPUT")
    if out:
        with open(out, "a", encoding="utf-8") as f:
            f.write(f"message={message}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
