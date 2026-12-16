#!/usr/bin/env python3
"""Rule lab: test the site's signals and daily ranking on its own point-in-time history.

Every Market data run commits data/market.js, so the git history holds an exact,
point-in-time snapshot of every stock for every session since 29 Sep 2026. This script
replays those snapshots (nothing is looked up after the fact) and measures, per market:

  * signals: rank correlation (IC) of each input with the next 1 / 5 / 20 sessions'
    return in excess of the index, with an overlap-adjusted t-stat (Newey-West);
  * rules: the daily list's top 3 under the current pullback score and the old chart
    score, as return minus the equal-weight universe, for 1- and 5-session holds;
  * levels: expectancy (in ATRs) of daily-screen stocks for a grid of stops/targets.

Writes data/lab.js for the "How it works" tab (CRITERIA.md section 12). Needs the repo's
full history (actions/checkout with fetch-depth: 0); with a shallow clone it writes nothing.

Usage:  python3 scripts/rule_lab.py
"""
from __future__ import annotations

import datetime as dt
import json
import math
import pathlib
import subprocess
import sys
from collections import defaultdict

import numpy as np

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from marketlib import chart_score  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "lab.js"
SIGNALS = {"rs1m": "1-month strength vs index", "rs3m": "3-month strength vs index", "mom6v": "6-month return ÷ volatility",
           "near52": "Nearness to 52-week high", "ext": "Stretch above 20-day avg", "atrPct": "Volatility (ATR %)",
           "chg1d": "Yesterday's % change", "old": "Old chart score", "pull": "Pullback score"}


def git(*args: str) -> str:
    return subprocess.run(["git", "-C", str(ROOT), *args], capture_output=True, text=True).stdout


def assigned(text: str, marker: str):
    i = text.find(marker)
    return None if i < 0 else json.loads(text[text.index("{", i): text.rindex("}") + 1])


def load_history():
    revs = [l.split() for l in git("log", "--reverse", "--format=%H", "--", "data/market.js").split("\n") if l.strip()]
    panel, screens, bench = {}, {}, {}
    for (h,) in revs:
        o = assigned(git("show", f"{h}:data/market.js"), "window.MARKET = ")
        if not o:
            continue
        for t, m in o.get("stocks", {}).items():
            if m.get("date") and not m.get("styleOnly"):
                panel[(t, m["date"])] = m
        for mk, b in (o.get("benchmarks") or {}).items():
            if b and b.get("date"):
                bench[(mk, b["date"])] = b["close"]
        for mk, sc in (o.get("screen") or {}).items():
            d = (o.get("latestSession") or {}).get(mk)
            if d:
                screens[(mk, d)] = set(sc.get("daily", []))
    return panel, screens, bench, len(revs)


def market_of(t: str) -> str:
    return "IN" if t.endswith(".NS") else "US"


def adjacent(a: str, b: str) -> bool:
    x, y = dt.date.fromisoformat(a), dt.date.fromisoformat(b)
    return (y - x).days == 1 or ((y - x).days == 3 and y.weekday() == 0)


def rows_for(panel, screens, bench):
    series = defaultdict(dict)
    for (t, d), m in panel.items():
        series[t][d] = m
    out = []
    for mk in ("IN", "US"):
        days = sorted({d for (t, d) in panel if market_of(t) == mk})
        idx = {d: i for i, d in enumerate(days)}
        for t, ser in series.items():
            if market_of(t) != mk:
                continue
            for d, m in ser.items():
                c, atr = m.get("close"), m.get("atr")
                if not c or not atr or (mk, d) not in bench:
                    continue
                r = {"m": mk, "d": d, "scr": t in screens.get((mk, d), set()),
                     "rs1m": m.get("rs1m"), "rs3m": m.get("rs3m"), "near52": m.get("fromHigh52"), "ext": m.get("extAtr"),
                     "atrPct": m.get("atrPct"), "chg1d": m.get("changePct"),
                     "mom6v": m["ret6m"] / m["atrPct"] if m.get("ret6m") is not None and m.get("atrPct") else None,
                     "lead": (m.get("rs3m") or 0) > 0 and bool(m.get("sma50Rising")),
                     "near10": (m.get("fromHigh52") if m.get("fromHigh52") is not None else -99) >= -10}
                r["old"] = chart_score(m, False) if m.get("extAtr") is not None else None
                r["pull"] = chart_score(m, True) if m.get("extAtr") is not None and m.get("changePct") is not None else None
                i = idx[d]
                for H in (1, 5, 20):
                    j = i + H
                    if j < len(days) and days[j] in ser and (mk, days[j]) in bench:
                        if H == 1 and not adjacent(d, days[j]):
                            continue
                        ret = ser[days[j]]["close"] / c - 1
                        if abs(ret) > 0.35:       # unadjusted split or bonus
                            continue
                        r[f"r{H}"] = ret
                        r[f"x{H}"] = ret - (bench[(mk, days[j])] / bench[(mk, d)] - 1)
                if i + 1 < len(days) and days[i + 1] in ser and adjacent(d, days[i + 1]):
                    n = ser[days[i + 1]]
                    if n.get("high") and n.get("low") and abs(n["close"] / c - 1) < 0.35:
                        r["mfe"], r["mae"], r["cl"] = (n["high"] - c) / atr, (c - n["low"]) / atr, (n["close"] - c) / atr
                out.append(r)
    return out


def rank(a):
    o = np.argsort(a, kind="mergesort")
    r = np.empty(len(a))
    r[o] = np.arange(len(a))
    return r


def spearman(x, y):
    rx, ry = rank(np.asarray(x, float)), rank(np.asarray(y, float))
    return float(np.corrcoef(rx, ry)[0, 1])


def hac_t(a, lag):
    a = np.asarray(a, float)
    n = len(a)
    if n < 3:
        return None
    e = a - a.mean()
    v = e @ e / n
    for l in range(1, min(lag, n - 1) + 1):
        v += 2 * (1 - l / (lag + 1)) * (e[l:] @ e[:-l]) / n
    return float(a.mean() / math.sqrt(v / n)) if v > 0 else None


def main() -> int:
    panel, screens, bench, nrev = load_history()
    if nrev < 30:
        print("rule_lab: not enough history (shallow clone?); nothing written")
        return 0
    rows = rows_for(panel, screens, bench)
    by = defaultdict(list)
    for r in rows:
        by[(r["m"], r["d"])].append(r)
    keys = sorted(by, key=lambda k: k[1])
    result = {"generated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M+00:00"),
              "from": min(k[1] for k in keys), "to": max(k[1] for k in keys),
              "days": {mk: sum(1 for k in keys if k[0] == mk) for mk in ("IN", "US")},
              "stockDays": len(rows), "signalNames": SIGNALS, "ic": [], "rules": [], "levels": []}
    for mk in ("IN", "US"):
        for H in (1, 5, 20):
            for f in SIGNALS:
                ics = []
                for k in keys:
                    if k[0] != mk:
                        continue
                    pts = [(r[f], r[f"x{H}"]) for r in by[k] if r.get(f) is not None and f"x{H}" in r]
                    if len(pts) >= 30:
                        ics.append(spearman(*zip(*pts)))
                if len(ics) >= 5:
                    t = hac_t(ics, max(1, H - 1))
                    result["ic"].append({"market": mk, "h": H, "signal": f, "ic": round(float(np.mean(ics)), 3),
                                         "t": round(t, 2) if t is not None else None, "n": len(ics)})
        for H in (1, 5):
            for name, key in (("Pullback score (current)", "pull"), ("Old chart score", "old")):
                v = []
                for k in keys:
                    if k[0] != mk:
                        continue
                    rs = [r for r in by[k] if f"r{H}" in r]
                    if len(rs) < 50:
                        continue
                    pool = [r for r in rs if r["scr"] and r["lead"] and r.get(key) is not None
                            and (key == "old" or r["near10"])]
                    if not pool:
                        continue
                    top = sorted(pool, key=lambda r: -r[key])[:3]
                    v.append((np.mean([r[f"r{H}"] for r in top]) - np.mean([r[f"r{H}"] for r in rs])) * 100)
                if len(v) >= 5:
                    v = np.array(v)
                    h = len(v) // 2
                    t = hac_t(v, max(1, H - 1))
                    result["rules"].append({"market": mk, "h": H, "rule": name, "n": len(v), "avg": round(float(v.mean()), 3),
                                            "t": round(t, 2) if t is not None else None, "hit": round(float((v > 0).mean()), 2),
                                            "firstHalf": round(float(v[:h].mean()), 3), "secondHalf": round(float(v[h:].mean()), 3)})
        d = [r for r in rows if r["m"] == mk and r["scr"] and "mfe" in r]
        if d:
            mfe, mae, cl = (np.array([r[x] for r in d]) for x in ("mfe", "mae", "cl"))
            for stop in (0.75, 1.0):
                for tgt in (1.25, 1.5):
                    ev = np.where(mae >= stop, -stop, np.where(mfe >= tgt, tgt, cl)).mean()
                    result["levels"].append({"market": mk, "stop": stop, "target": tgt, "evAtr": round(float(ev), 3),
                                             "pTarget": round(float((mfe >= tgt).mean()), 3),
                                             "pStop": round(float((mae >= stop).mean()), 3), "n": len(d)})
    OUT.write_text("// Generated by scripts/rule_lab.py - do not edit by hand. CRITERIA.md section 12.\n"
                   "window.LAB = " + json.dumps(result, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"rule_lab: {len(rows)} stock-days {result['from']}..{result['to']}; wrote {OUT.relative_to(ROOT)}")
    for r in result["rules"]:
        print(f"  {r['market']} {r['h']}d {r['rule']:26s} n={r['n']} avg {r['avg']:+.3f}% t {r['t']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
