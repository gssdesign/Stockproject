#!/usr/bin/env python3
"""SI Score: one 0-100 multi-factor rank for every stock, plus the SI Top 10.

Reads data/market.js (prices + technicals) and data/fundamentals.js, writes
data/scores.js. Rules live in CRITERIA.md section 11; change both together.

Why a composite: quality, value and momentum each earn a premium on their own,
but value and momentum are negatively correlated, so a blend is steadier than
any single factor (Asness, Moskowitz & Pedersen 2013; Asness, Frazzini &
Pedersen 2019). Every metric is ranked against the same market (US vs India)
so the numbers are percentiles, not opinions.

Also writes:
  - the SI Top 10 model portfolio per market (rebalanced on the first run of
    each month, fixed in between, with a hold buffer to limit turnover) and a
    permanent ledger of every position it ever held;
  - "edge": the honest track record of the daily/weekly/monthly picks vs the
    index, before and after estimated trading costs.

Usage:  python3 scripts/si_score.py
"""
from __future__ import annotations

import datetime as dt
import glob
import json
import math
import pathlib
import statistics as st
from collections import Counter, defaultdict

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OUT = DATA / "scores.js"

WEIGHTS = {"q": 0.30, "v": 0.25, "m": 0.25, "g": 0.10, "s": 0.10}
FACTOR_NAMES = {"q": "Quality", "v": "Value", "m": "Momentum", "g": "Growth", "s": "Safety"}
TOP_N = 10            # model portfolio size per market
ON_DECK = 15          # ranks 11-25 shown as "on deck"
HOLD_BUFFER = 30      # a holding stays at rebalance while its eligible rank is <= this
SECTOR_CAP = 3        # max holdings per sector
MIN_VALUE = {"US": 20e6, "IN": 20e7}   # 20-day avg traded value: $20M / Rs 20 cr
# Round-trip cost estimates (% of position): India delivery STT 0.1% each side plus
# exchange/SEBI/stamp/GST; intraday STT 0.025% on the sell side. US: spread/slippage only.
COSTS = {("IN", "daily"): 0.10, ("IN", "weekly"): 0.25, ("IN", "monthly"): 0.25,
         ("US", "daily"): 0.05, ("US", "weekly"): 0.05, ("US", "monthly"): 0.05}
FIN = "Financial Services"


def read_assigned(path: pathlib.Path, marker: str) -> dict:
    text = path.read_text(encoding="utf-8")
    start = text.index("{", text.index(marker))
    return json.loads(text[start: text.rindex("}") + 1])


def market_of(t: str) -> str:
    return "IN" if t.endswith(".NS") or t.endswith(".BO") else "US"


def num(x):
    return x if isinstance(x, (int, float)) and math.isfinite(x) else None


def pct_ranks(values: dict[str, float | None], higher_better=True) -> dict[str, float]:
    """Percentile (0..1) of each non-null value; ties share the average rank."""
    items = [(k, v) for k, v in values.items() if v is not None]
    if len(items) < 5:
        return {}
    items.sort(key=lambda kv: kv[1] if higher_better else -kv[1])
    n, out, i = len(items), {}, 0
    while i < n:
        j = i
        while j + 1 < n and items[j + 1][1] == items[i][1]:
            j += 1
        r = ((i + j) / 2) / (n - 1)
        for k in range(i, j + 1):
            out[items[k][0]] = r
        i = j + 1
    return out


def metrics(t: str, m: dict, f: dict | None) -> dict:
    """Raw metrics for one stock. None = not available."""
    f = f or {}
    fin = (f.get("sector") or m.get("sector")) == FIN
    pe, fpe, pb = num(f.get("pe")), num(f.get("forwardPe")), num(f.get("pb"))
    close, s50, s200 = m.get("close"), m.get("sma50"), m.get("sma200")
    trend = None
    if close and s50 and s200:
        trend = (close > s50) + (close > s200) + (s50 > s200) + bool(m.get("sma50Rising"))
    yrs = f.get("years") or 0
    fcfy = f.get("fcfYears") or 0
    return {
        # Quality: profitable, consistent, cash-generative, not over-borrowed
        "avgRoe": num(f.get("avgRoe")), "minRoe": num(f.get("minRoe")), "roa": num(f.get("roa")),
        "opMargin": None if fin else num(f.get("opMargin")),
        "fcfCons": (f.get("fcfPositiveYears") or 0) / fcfy if fcfy and not fin else None,
        "profitCons": (f.get("profitYears") or 0) / yrs if yrs else None,
        "lowDebt": None if fin or num(f.get("debtEquity")) is None else -f["debtEquity"],
        # Value: earnings, forward earnings, cash-flow and dividend yields
        "ey": (1 / pe if pe and pe > 0 else (-1.0 if pe is not None else None)),
        "fey": (1 / fpe if fpe and fpe > 0 else (-1.0 if fpe is not None else None)),
        "fcfYield": None if fin else num(f.get("fcfYield")),
        "bm": (1 / pb if pb and pb > 0 else None),
        "divY": num(f.get("dividendYield")),
        # Momentum: NSE-style volatility-adjusted 6-month return, 3-month strength vs index,
        # nearness to the 52-week high (George & Hwang 2004) and trend alignment
        "mom6v": (m["ret6m"] / m["atrPct"]) if num(m.get("ret6m")) is not None and m.get("atrPct") else None,
        "rs3m": num(m.get("rs3m")), "ret6m": num(m.get("ret6m")),
        "near52": num(m.get("fromHigh52")), "trend": trend,
        # Growth
        "revCagr": num(f.get("revCagr")), "profitCagr": num(f.get("profitCagr")), "revGrowth": num(f.get("revGrowth")),
        # Safety: calm price (liquidity is kept only as a red-flag filter, not a score)
        "lowVol": -m["atrPct"] if m.get("atrPct") else None,
        "liq": math.log(m["avgValue20"]) if m.get("avgValue20") else None,
    }


FACTORS = {
    "q": ["avgRoe", "minRoe", "roa", "opMargin", "fcfCons", "profitCons", "lowDebt"],
    "v": ["ey", "fey", "fcfYield", "bm", "divY"],
    "m": ["mom6v", "rs3m", "ret6m", "near52", "trend"],
    "g": ["revCagr", "profitCagr", "revGrowth"],
    # Safety = low volatility only. Liquidity was dropped on 17 Dec 2026: it is a size proxy, and in the
    # Sep-Dec 2026 point-in-time test it turned the US SI Score's 20-day IC negative (-0.05 -> +0.02).
    "s": ["lowVol"],
}
SECTOR_RELATIVE = {"ey", "fey", "bm", "fcfYield"}   # value is judged half vs the market, half vs the sector


def score_market(tickers, raw, sectors):
    """Return {ticker: {"q":..,"v":..,...,"si":..}} with factor and SI percentiles 0-100."""
    pr: dict[str, dict[str, float]] = {}
    keys = sorted({k for ks in FACTORS.values() for k in ks})
    for k in keys:
        vals = {t: raw[t][k] for t in tickers}
        r = pct_ranks(vals)
        if k in SECTOR_RELATIVE:
            by_sec = defaultdict(dict)
            for t in tickers:
                by_sec[sectors.get(t) or "?"][t] = raw[t][k]
            for sec, vs in by_sec.items():
                if sum(v is not None for v in vs.values()) >= 8:
                    rs = pct_ranks(vs)
                    for t, x in rs.items():
                        r[t] = (r[t] + x) / 2
        pr[k] = r
    fac_raw = {f: {} for f in FACTORS}
    for t in tickers:
        for f, ks in FACTORS.items():
            got = [pr[k][t] for k in ks if t in pr[k]]
            fac_raw[f][t] = st.mean(got) if len(got) * 2 >= len(ks) else None
    fac = {f: {t: round(1 + 98 * x) for t, x in pct_ranks(v).items()} for f, v in fac_raw.items()}
    comp = {}
    for t in tickers:
        if fac["q"].get(t) is None or fac["m"].get(t) is None:
            comp[t] = None   # need at least quality and momentum to rank a stock
            continue
        w = sum(WEIGHTS[f] for f in FACTORS if fac[f].get(t) is not None)
        comp[t] = sum(WEIGHTS[f] * fac[f][t] for f in FACTORS if fac[f].get(t) is not None) / w
    si = {t: round(1 + 98 * x) for t, x in pct_ranks(comp).items()}
    out = {}
    for t in tickers:
        out[t] = {f: fac[f].get(t) for f in FACTORS}
        out[t]["si"] = si.get(t)
    return out


def tier(si):
    if si is None:
        return "Unrated"
    return "Elite" if si >= 90 else "Strong" if si >= 75 else "Fair" if si >= 50 else "Weak" if si >= 25 else "Avoid"


def red_flags(t, m, f, mk):
    """Reasons a stock can't enter the SI Top 10, however high it scores."""
    flags = []
    if not f or (f.get("years") or 0) < 3:
        flags.append("under 3 years of financials")
        return flags
    fin = f.get("sector") == FIN
    if (f.get("profitYears") or 0) < f.get("years", 0):
        flags.append("a loss-making year")
    if not fin and (f.get("fcfYears") or 0) and (f.get("fcfPositiveYears") or 0) < f["fcfYears"] - 1:
        flags.append("negative free cash flow in 2+ years")
    if not fin and (num(f.get("debtEquity")) or 0) > 2:
        flags.append(f"debt/equity {f['debtEquity']:.1f}")
    if not (num(f.get("pe")) or 0) > 0:
        flags.append("no trailing earnings")
    if (m.get("avgValue20") or 0) < MIN_VALUE[mk]:
        flags.append("thinly traded")
    if (m.get("atrPct") or 99) > 5:
        flags.append(f"very volatile (ATR {m.get('atrPct')}%)")
    if m.get("close") and m.get("sma200") and m["close"] < m["sma200"] and not m.get("sma50Rising"):
        flags.append("in a downtrend (below a falling trend)")
    return flags


def fmt_pct(x, d=0):
    return f"{x * 100:.{d}f}%"


def why(t, m, f, sc, sec_pe):
    """Plain-English reasons from the two strongest factors and a caution from the weakest."""
    f = f or {}
    bits = {
        "q": lambda: "4-yr avg ROE " + fmt_pct(f["avgRoe"]) + (f", FCF positive {f.get('fcfPositiveYears')}/{f.get('fcfYears')} yrs"
                                                            if f.get("fcfYears") and f.get("sector") != FIN else "")
        if num(f.get("avgRoe")) is not None else "consistent profits",
        "v": lambda: (f"P/E {f['pe']:.0f} vs sector median {sec_pe:.0f}" if num(f.get("pe")) and sec_pe else
                      f"P/E {f['pe']:.0f}" if num(f.get("pe")) else "cheap on cash flow"),
        "m": lambda: f"{m['ret6m']:+.0f}% in 6 months, {abs(m.get('fromHigh52') or 0):.0f}% off its 52-week high"
        if num(m.get("ret6m")) is not None else "strong trend",
        "g": lambda: f"revenue {fmt_pct(f['revCagr'])}/yr, profit {fmt_pct(f['profitCagr'])}/yr"
        if num(f.get("revCagr")) is not None and num(f.get("profitCagr")) is not None else "growth history incomplete",
        "s": lambda: f"typical daily move {m.get('atrPct', 0):.1f}%",
    }
    ranked = sorted([k for k in FACTORS if sc.get(k) is not None], key=lambda k: -sc[k])
    core = [k for k in ranked if k != "s"]
    pros = [f"{FACTOR_NAMES[k]} {sc[k]}: {bits[k]()}" for k in core[:2]]
    weak = ranked[-1] if ranked else None
    con = f"Weakest: {FACTOR_NAMES[weak]} {sc[weak]} ({bits[weak]()})" if weak and sc[weak] < 50 else None
    return pros, con


# --------------------------------------------------------------------------- edge
def load_batches():
    picks = read_assigned(DATA / "picks.js", "window.PICKS = ")["batches"]
    trk = read_assigned(DATA / "prices.js", "window.PRICES = ").get("tracking", {})
    rows = [(b, trk.get(b["id"], {})) for b in picks]
    for path in sorted(glob.glob(str(DATA / "archive" / "2*.js"))):
        month = pathlib.Path(path).stem
        a = read_assigned(pathlib.Path(path), f'window.ARCHIVE["{month}"] = ')
        rows += [(b, a.get("tracking", {}).get(b["id"], {})) for b in a["batches"]]
    return [(b, t) for b, t in rows if not b.get("superseded")]


def edge_stats():
    """Finished picks vs the index over the same window, before and after costs."""
    batches = load_batches()
    # Index close after session D = benchmarkRef of the first daily batch dated after D.
    refs = defaultdict(dict)
    for b, _ in batches:
        if b.get("horizon") == "daily":
            for mk, c in (b.get("context") or {}).items():
                if num(c.get("benchmarkRef")):
                    refs[mk][b["date"]] = c["benchmarkRef"]
    order = {mk: sorted(v) for mk, v in refs.items()}

    def index_after(mk, day):
        """Index close of session `day`: the next daily batch's reference, if it follows within 4 days."""
        lim = (dt.date.fromisoformat(day) + dt.timedelta(days=4)).isoformat()
        for d in order.get(mk, []):
            if d > day:
                return refs[mk][d] if d <= lim else None
        return None

    groups, skips = defaultdict(list), Counter()
    for b, trk in batches:
        h = b.get("horizon", "monthly")
        for p in b["picks"]:
            t = trk.get(p["yahoo"]) or {}
            if not t or t.get("status") in (None, "Open") or num(t.get("returnPct")) is None:
                continue
            if t.get("skipped"):
                skips[(h, p["market"])] += 1      # never tradeable at the published price
                continue
            mk = p["market"]
            kind = ("chart" if p.get("planBBasis") == "chart" else "planB") if p.get("planB") else "standard"
            ctx = (b.get("context") or {}).get(mk) or {}
            idx = num((trk.get(ctx.get("benchmark") or "") or {}).get("returnPct"))   # the site's own index scoring
            if idx is None:
                start, end = num(ctx.get("benchmarkRef")), index_after(mk, b.get("expires") or b["date"])
                idx = (end / start - 1) * 100 if start and end else None
            if num(t.get("followReturnPct")) is not None:   # real entry (CRITERIA.md section 12)
                t = {**t, "returnPct": t["followReturnPct"], "closeReturnPct": t["followReturnPct"]}
            win = num(t.get("closeReturnPct"))
            if win is not None and abs(win - t["returnPct"]) > 15:
                win = None   # bad bar (split/bonus not adjusted): fall back to the plan return
            row = {"ret": t["returnPct"], "win": win if win is not None else t["returnPct"], "idx": idx, "cost": COSTS[(mk, h)],
                   "hit": bool(t.get("targetHit") or t.get("status") == "Target hit"),
                   "stop": bool(t.get("stopHit") or t.get("status") == "Stopped out")}
            for key in ((h, mk, kind), (h, mk, "all")):
                groups[key].append(row)
    out = []
    for (h, mk, kind), rs in sorted(groups.items()):
        with_idx = [r for r in rs if r["idx"] is not None]
        alpha = [r["win"] - r["idx"] for r in with_idx]   # same window as the index
        out.append({
            "horizon": h, "market": mk, "kind": kind, "n": len(rs),
            "targetRate": round(sum(r["hit"] for r in rs) / len(rs), 3),
            "stopRate": round(sum(r["stop"] for r in rs) / len(rs), 3),
            "winRate": round(sum(r["ret"] > 0 for r in rs) / len(rs), 3),
            "avgRet": round(st.mean(r["ret"] for r in rs), 2),
            "avgAfterCost": round(st.mean(r["ret"] - r["cost"] for r in rs), 2),
            "nIdx": len(with_idx),
            "avgIdx": round(st.mean(r["idx"] for r in with_idx), 2) if with_idx else None,
            "alpha": round(st.mean(alpha), 2) if alpha else None,
            "alphaAfterCost": round(st.mean(a - r["cost"] for a, r in zip(alpha, with_idx)), 2) if alpha else None,
            "beatRate": round(sum(a > 0 for a in alpha) / len(alpha), 3) if alpha else None,
            "cost": rs[0]["cost"],
            "skipped": skips[(h, mk)] if kind == "all" else None,
        })
    return out


# --------------------------------------------------------------------------- portfolio
def first_of_next_month(d: dt.date) -> str:
    return (d.replace(day=1) + dt.timedelta(days=32)).replace(day=1).isoformat()


def rebalance(prev, ranked, sectors, stocks, today, bench, mk):
    """Monthly rebalance with a hold buffer and sector cap. Returns (portfolio, closed positions)."""
    held = {h["t"]: h for h in (prev or {}).get("holdings", [])}
    rank = {t: i + 1 for i, t in enumerate(ranked)}
    keep = [t for t in held if rank.get(t, 999) <= HOLD_BUFFER]
    keep.sort(key=lambda t: rank[t])
    chosen, per_sector = [], Counter()
    for t in keep + [t for t in ranked if t not in keep]:
        if len(chosen) >= TOP_N:
            break
        sec = sectors.get(t) or "?"
        if per_sector[sec] >= SECTOR_CAP:
            continue
        chosen.append(t)
        per_sector[sec] += 1
    closed = []
    for t, h in held.items():
        if t not in chosen:
            px = (stocks.get(t) or {}).get("close")
            closed.append({**h, "removedOn": today, "removedPrice": px,
                           "ret": round((px / h["addedPrice"] - 1) * 100, 2) if px else None,
                           "reason": f"rank {rank[t]}" if t in rank else "no longer eligible"})
    holdings = []
    for t in chosen:
        m = stocks[t]
        h = held.get(t) or {"t": t, "addedOn": today, "addedPrice": m["close"], "benchAtAdd": bench}
        holdings.append(h)
    return {"since": (prev or {}).get("since") or today, "rebalanced": today,
            "nextRebalance": first_of_next_month(dt.date.fromisoformat(today)),
            "benchStart": (prev or {}).get("benchStart") or bench, "holdings": holdings}, closed


def main() -> int:
    market = read_assigned(DATA / "market.js", "window.MARKET = ")
    fund = read_assigned(DATA / "fundamentals.js", "window.FUNDAMENTALS = ")
    stocks, fstocks = market["stocks"], fund["stocks"]
    prev = {}
    if OUT.exists():
        try:
            prev = read_assigned(OUT, "window.SCORES = ")
        except Exception:
            prev = {}
    today = dt.datetime.now(dt.timezone(dt.timedelta(hours=5, minutes=30))).date().isoformat()

    raw, sectors = {}, {}
    for t, m in stocks.items():
        raw[t] = metrics(t, m, fstocks.get(t))
        sectors[t] = (fstocks.get(t) or {}).get("sector") or m.get("sector")
    result = {"generated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M+00:00"),
              "weights": WEIGHTS, "fundamentalsAsOf": fund.get("generated"), "priceAsOf": market.get("latestSession"),
              "rules": {"topN": TOP_N, "holdBuffer": HOLD_BUFFER, "sectorCap": SECTOR_CAP,
                        "minValue": MIN_VALUE, "costs": {f"{a}-{b}": c for (a, b), c in COSTS.items()}},
              "markets": {}, "all": {}, "ledger": list(prev.get("ledger", []))}

    for mk in ("IN", "US"):
        tick = [t for t in stocks if market_of(t) == mk]
        sc = score_market(tick, raw, sectors)
        sec_pe = defaultdict(list)
        for t in tick:
            pe = num((fstocks.get(t) or {}).get("pe"))
            if pe and pe > 0:
                sec_pe[sectors[t]].append(pe)
        sec_med = {s: st.median(v) for s, v in sec_pe.items() if len(v) >= 5}
        ranked_all = sorted([t for t in tick if sc[t]["si"] is not None], key=lambda t: -sc[t]["si"])
        flags = {t: red_flags(t, stocks[t], fstocks.get(t), mk) for t in tick}
        eligible = [t for t in ranked_all if not flags[t]]
        for t in tick:
            s = sc[t]
            result["all"][t] = [s["si"], s["q"], s["v"], s["m"], s["g"], s["s"],
                                (eligible.index(t) + 1) if t in eligible else None,
                                (stocks[t].get("name") or t)[:40], sectors[t] or "", 0 if not flags[t] else 1]
        bench = (market.get("benchmarks", {}).get(mk) or {})
        bclose = bench.get("close")
        prev_mk = (prev.get("markets") or {}).get(mk) or {}
        port = prev_mk.get("portfolio")
        if not port or today >= port.get("nextRebalance", "0000"):
            port, closed = rebalance(port, eligible, sectors, stocks, today, bclose, mk)
            result["ledger"] += [{**c, "market": mk} for c in closed]
        prev_rank = {d["t"]: d["rank"] for d in prev_mk.get("top", [])}

        def card(t, i):
            m, f = stocks[t], fstocks.get(t) or {}
            pros, con = why(t, m, f, sc[t], sec_med.get(sectors[t]))
            return {"t": t, "rank": i + 1 if i is not None else None, "flags": flags[t], "prevRank": prev_rank.get(t), "name": m.get("name") or f.get("name") or t,
                    "sector": sectors[t], "si": sc[t]["si"], "tier": tier(sc[t]["si"]),
                    "f": {k: sc[t][k] for k in FACTORS}, "close": m.get("close"), "date": m.get("date"),
                    "chg": m.get("changePct"), "ret6m": m.get("ret6m"), "rs3m": m.get("rs3m"),
                    "fromHigh52": m.get("fromHigh52"), "atrPct": m.get("atrPct"),
                    "pe": num(f.get("pe")), "roe": num(f.get("avgRoe")), "de": num(f.get("debtEquity")),
                    "revCagr": num(f.get("revCagr")), "profitCagr": num(f.get("profitCagr")),
                    "divY": num(f.get("dividendYield")), "secPe": sec_med.get(sectors[t]), "pros": pros, "con": con}

        holdings = []
        for h in port["holdings"]:
            m = stocks.get(h["t"]) or {}
            px = m.get("close")
            holdings.append({**h, "price": px, "ret": round((px / h["addedPrice"] - 1) * 100, 2) if px else None,
                             "benchRet": round((bclose / h["benchAtAdd"] - 1) * 100, 2) if bclose and h.get("benchAtAdd") else None,
                             "rankNow": (eligible.index(h["t"]) + 1) if h["t"] in eligible else None})
        rets = [h["ret"] for h in holdings if h["ret"] is not None]
        result["markets"][mk] = {
            "universe": len(tick), "rated": len(ranked_all), "eligible": len(eligible),
            "benchmark": {"name": bench.get("name") or ("Nifty 50" if mk == "IN" else "S&P 500"),
                          "close": bclose, "date": bench.get("date"), "regime": bench.get("regime")},
            "top": [card(t, i) for i, t in enumerate(eligible[:TOP_N + ON_DECK])],
            # holdings that slipped out of the top 25 (kept by the buffer) still need a card
            "extra": {h["t"]: card(h["t"], eligible.index(h["t"]) if h["t"] in eligible else None)
                      for h in holdings if h["t"] not in eligible[:TOP_N + ON_DECK] and h["t"] in stocks},
            "portfolio": {**port, "holdings": holdings,
                          "avgRet": round(st.mean(rets), 2) if rets else None,
                          "benchRet": round((bclose / port["benchStart"] - 1) * 100, 2) if bclose and port.get("benchStart") else None},
            "flagCounts": dict(Counter(x for t in tick for x in flags[t]).most_common(8)),
        }
    result["edge"] = edge_stats()
    OUT.write_text("// Generated by scripts/si_score.py - do not edit by hand. Rules: CRITERIA.md section 11.\n"
                   "// all[ticker] = [SI, Quality, Value, Momentum, Growth, Safety, eligible rank, name, sector, flagged]\n"
                   "window.SCORES = " + json.dumps(result, ensure_ascii=False, separators=(",", ":")) + ";\n",
                   encoding="utf-8")
    for mk in ("IN", "US"):
        top = result["markets"][mk]["top"][:TOP_N]
        print(mk, "rated", result["markets"][mk]["rated"], "eligible", result["markets"][mk]["eligible"])
        for c in top:
            print(f"  {c['rank']:2d}. {c['t']:14s} SI {c['si']:3d}  Q{c['f']['q']} V{c['f']['v']} M{c['f']['m']} "
                  f"G{c['f']['g']} S{c['f']['s']}  {c['sector']}")
    print("wrote", OUT, f"{OUT.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
