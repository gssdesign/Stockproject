# Stock selection & recommendation criteria

The single rulebook for **daily, weekly and monthly** picks. The research routines
must follow it exactly, and the site's Method tab summarizes it. Numbers in §3–§4
are implemented in `scripts/marketlib.py` (some are tuned automatically, §7); change both together.

## 0. Principles
1. **Accuracy over quantity.** Publish fewer picks when fewer qualify (daily max 3, weekly/monthly max 5, §11). Never pad the list.
2. **Every number comes from data, not memory or snippets.** Prices, averages, ATR and
   relative strength come from `data/market.js` (exact exchange closes built nightly by
   the *Market data* GitHub Action) via `scripts/levels.py`.
3. **Buy strength with a reason, not hope.** A pick needs a trend, relative strength
   *and* a dated catalyst. A good story on a broken chart doesn't qualify.
4. **Plan the exit before the entry.** Buy zone, target and stop are fixed at publication.

## 1. Workflow for every run
1. `git pull`. Check that `data/market.js` was generated within the last 36 hours
   (`python3 scripts/levels.py daily --screen US` prints its age). If it's stale or
   missing, say so in the context summary and publish **only** picks whose prices you can
   confirm from two reputable sources (§5). Mark them clearly.
2. **Read the regime** from the snapshot (S&P 500 / Nifty 50 vs their 50- and 200-day
   averages): `risk-on`, `neutral` or `risk-off`. In `risk-off`, prefer low-volatility
   leaders and publish at most 3 picks per market unless more are exceptionally strong.
3. **Start from the screen:** `python3 scripts/levels.py <horizon> --screen US|IN`
   lists stocks that pass every hard check (§3), strongest relative strength first.
4. **Find catalysts** (§2) for screen names with WebSearch, from reputable sources (§5).
   A stock outside the screen may be used only if `levels.py <horizon> TICKER` shows
   it passes every check.
5. **Take all prices and levels from `levels.py`.** You may tighten a target (e.g. to
   sit below a clear resistance or the analyst consensus) as long as reward:risk stays
   at or above the minimum (§4). Never widen the stop or raise the target beyond the tool's values.
6. Apply the portfolio rules (§6), then run the self-check (§8) before writing.

## 2. Catalyst: what counts (strongest evidence first)
| Catalyst | Why it works | How to use it |
|---|---|---|
| **Positive earnings surprise + raised guidance, already reported** | Post-earnings-announcement drift: prices keep moving toward the news for weeks (Bernard & Thomas, 1989) | Buy *after* the report if the stock held its gain. Best for weekly/monthly. |
| **Analyst upgrade / big target raise from a major broker** | Prices drift after upgrades for weeks (Womack, 1996) | Name the broker, the old and new rating or target, and the date. |
| **Material order / contract win** | New revenue the market prices in over time | Value ≥ ~2% of annual revenue; official press release or filing. |
| **Scheduled data inside the window** (monthly sales, cargo, RBI/Fed decision) | Known date, estimates available | Say what's expected and why it should beat. |
| **Sector tailwind with the stock leading** | Industry momentum (Moskowitz & Grinblatt, 1999) | Only together with one of the above. |

Rules:
- The catalyst must land **inside the holding window** (daily: that session or overnight;
  weekly: ≤ 7 days; monthly: ≤ 30 days), or have happened within the last 3 / 7 / 21 days.
- **Binary events** (earnings or FDA-style decisions not yet announced):
  - **Daily:** never pick a stock that reports during or just before the session you're picking for.
  - **Weekly:** a report inside the 7-day window counts as a binary event: at most **one** per list,
    `"risk": "High"`, with the date in `watch`.
  - **Monthly:** in earnings season most stocks report inside a 30-day window. That's allowed, but the
    date must be stated in `watch` ("reassess before the report on …"). At most **one** pick per list
    may have a thesis that *depends* on the unreported result, and it's marked `"risk": "High"`.
  - A pick that depends only on an unreported result is a coin flip, not a catalyst. The Market data job
    also flags any earnings date inside the window on the site automatically.
- Momentum over 3–12 months tends to persist (Jegadeesh & Titman, 1993), but last week's
  biggest winners tend to give some back (Jegadeesh, 1990). So prefer **strong 3-month leaders on a
  pullback or tight consolidation**, not stocks that just spiked.

## 3. Hard checks (all must pass; `levels.py` shows PASS/FAIL)
| Check | Daily | Weekly | Monthly |
|---|---|---|---|
| **Liquidity**: 20-day avg traded value | US ≥ $50M, India ≥ ₹100 cr; price ≥ $10 / ₹50 | same | same |
| **Trend** | close > 20-day avg | close > 50-day avg **and** 50-day avg rising | same as weekly |
| **Relative strength** vs S&P 500 / Nifty 50 | 1-month > 0 | 3-month > 0 | 3-month > 0 |
| **Not a falling knife** | ≥ 10% above 52-week low | same | same |
| **Not overextended** | ≤ 3 ATR above 20-day avg | same | same |
| **Volatility fits horizon** (ATR % of price) | ≤ 4% | ≤ 5% | ≤ 4.5% |
| **Reward : risk** from the buy-zone middle | ≥ 1.5 | ≥ 1.8 | ≥ 2.0 |

India extras (check by search): skip stocks in NSE's ASM/GSM surveillance lists, stocks
stuck at circuit limits, and, for daily picks, stocks in the F&O ban list.

## 4. Levels (computed by `levels.py` from the last exact close C and ATR(14))
| | Buy zone | Stop (below zone middle) | Target (above zone middle) | Stop clamp |
|---|---|---|---|---|
| Daily | C − 0.40 ATR … C + 0.20 ATR | 1.00 ATR (0.75 before 17 Dec 2026) | 1.50 ATR (1.25 before) | 1.0%–3.5% |
| Weekly | C − 0.50 ATR … C + 0.25 ATR | 1.25 ATR | 2.25 ATR | 2%–7% |
| Monthly | C − 0.75 ATR … C + 0.25 ATR | 1.75 ATR | 3.5 ATR | 4%–10% |

ATR (Wilder, 1978) scales every level to how much the stock normally moves, so a sleepy
utility and a volatile chip stock get stops and targets of fair size. `refPrice` is always
the **official close of the last completed session** before the picks take effect, and
`refDate` is that session's date. Never use intraday or older prices.

## 5. Sources
- **Use:** exchange filings (NSE/BSE, SEC EDGAR), company investor-relations releases,
  Reuters, Bloomberg, Business Standard, Economic Times, Mint, Moneycontrol, BusinessToday,
  CNBC/CNBC-TV18, WSJ, FT, Barron's, MarketWatch, Yahoo Finance news, Investopedia (definitions only).
- **Don't use:** SEO or aggregator blogs, auto-generated "stock at X" pages (e.g. ad-hoc-news),
  prediction or "target 2030" sites, social media posts, YouTube, crypto sites, broker marketing pages.
- **Freshness:** sources dated within 3 days (daily), 7 days (weekly), 21 days (monthly),
  except background facts such as market share.
- **Two-source rule:** any figure not taken from `data/market.js` (estimates, contract value,
  broker target) needs a reputable source; if two sources disagree, use the more authoritative
  one or drop the claim.

## 6. Portfolio rules (per market, per list)
- At most **2 picks from the same sector**, and no two picks relying on the same single catalyst.
- At most **2 `High`-risk picks**; at most **1 binary event** (weekly/monthly only).
- Don't repeat a pick from the previous batch of the same horizon unless there's a new catalyst.
- The same stock may appear in different horizons only if each has its own reason.
- **Weekly and monthly lists are fixed for their whole window.** No new list of the same horizon
  is published until the current one has run its course (its `expires` date is today or earlier), and a published pick's
  levels never change: the Market data job verifies each pick once, then freezes it. Only the
  daily list changes every day.

## 7. Learning from results (automated)
`scripts/learn.py` runs after every results update (Market data Action). For each holding
period × market it measures the last 40 finished picks (target-met rate, stop rate, average
return, typical best/worst move in ATRs, and how winners and losers differed in entry
stretch and relative strength) and, **only with at least 20 finished picks**, nudges **one**
rule a small step, at most once every 7 days, within hard bounds:

| Rule | Tuned when | Step | Bounds |
|---|---|---|---|
| `target` (ATRs) | met < 30% and typical best move < 0.8× target → lower; met > 60%, stops < 25% and best move > 1.2× target → raise | 0.25 | ≥ min R:R × stop, 0.75×–1.5× default |
| `max_ext` (ATRs above 20-day avg) | stops > 50%, or losers bought ≥ 0.75 ATR more stretched than winners → tighten; stops < 25% and met ≥ 40% → relax | 0.5 | 1.0–3.0 |
| `min_rs` (pts vs index) | lower-strength half averaged ≥ 1 pt worse → raise toward the median | 1.0 | 0–10 |
| `stop` (ATRs) | never loosened beyond the default | 0.25 | 0.6×–1× default |

Learned values live in `data/tuning.js` and are applied automatically by `levels.py`, the
screen and `check_batch.py`, so routines must not override them. Every change is logged with
its reason on the site (How it works → How the rules are learning). Routines: read that line
in `levels.py` output and mention any rule in force in the context summary.

## 8. Self-check before publishing (every item must be true)
- [ ] Every pick shows **ELIGIBLE** in `levels.py` for this horizon, and its refPrice/refDate
      match the tool's close and date exactly.
- [ ] Buy zone, target and stop come from the tool, or are tightened within §1.5.
- [ ] Each pick has a dated catalyst inside the window, 3 numbered reasons with figures, a
      specific "what could go wrong", and 3 reputable, fresh sources.
- [ ] Portfolio rules (§6) hold; binary events are labeled.
- [ ] The context summary states the regime, the index close and date, and any data caveats.

After you push, the *Market data* Action re-checks every new pick against the real close
(`verified` field) and records its checks. Anything more than 0.3% off is re-anchored
automatically and shown on the site.

## 9. Plan B picks (RETIRED from 17 Dec 2026)
**No longer published.** Over 54 finished Plan B picks (Sep–Dec 2026) they trailed their index by
about 0.15% per pick before costs (India: target met 5% of the time, stopped out 29%), while the
Chart-only list beat it. From 17 Dec 2026 a market whose daily list would be empty goes straight to
the Chart-only list (§10). `check_batch.py` rejects new Plan B picks. The rules below are kept so
past Plan B picks can still be read in context.

If, after §1–§8, a market's **daily** list would be **empty**, the routine may publish Plan B
picks for that market so the day isn't blank. They are clearly labelled "Plan B" on the site
and are lower-conviction ideas, not standard recommendations.

What is relaxed: **only the catalyst requirement (§2).** A Plan B pick may rest on one of:
- `sector`: its sector or industry is leading (peers or the sector index up on fresh news within
  3 days) and the stock is among the leaders;
- `setup`: a strong leader (3-month RS ≥ +10 pts, 50-day average rising) pulling back to within
  1 ATR of its 20-day average, i.e. buying a leader on a dip;
- `older-catalyst`: a dated catalyst from 4–7 days ago that the price hasn't fully reflected.

What is **not** relaxed: every hard check (§3), levels (§4), sources (§5, still 3 reputable and
fresh, for the basis and the market backdrop), portfolio rules (§6), and the earnings rule: never
a stock that reports during or just before the session.

Extra limits that make up for the weaker catalyst:
- **At least 3** Plan B picks per market (at most 5; at most 3 in `risk-off`), and never mixed with
  standard picks for the same market on the same day. If fewer than 3 Plan B picks can be
  published, don't publish a short Plan B list: publish a Chart-only list instead (§10).
- Entry no more than **1 ATR** above the 20-day average, and 3-month relative strength > 0.
- `risk` is at least `"Medium"`.
- Fields: `"planB": true` and `"planBBasis"`: `"sector"`, `"setup"` or `"older-catalyst"`. The thesis
  says plainly why it's Plan B, and the market's context summary says the list is Plan B.

`check_batch.py` enforces these limits. Plan B results are shown with their label in Results
and are left out of the automatic rule tuning (§7), so they never loosen the standard rules.

## 10. Chart-only picks (daily only, the last resort so a list is never empty)
If an open market's daily list would be **empty** (no standard picks; Plan B is retired, §9), publish a **Chart-only** list for that market instead. (Added
23 Nov 2026 at the owner's request: every open market gets a daily list.) These rest on price
data alone, with no news reason to move today, so they are the lowest-conviction picks on the
site. Their record so far is weaker than news-based picks, and the site says so.

Which stocks: exactly the **top 3** of `python3 scripts/levels.py daily --chart US|IN`. That
ranking takes the daily screen (every §3 hard check passed), keeps stocks with 3-month relative
strength > 0, a rising 50-day average, an SI Score of at least 40 (§11) and a close within 10% of
the 52-week high, and sorts them by the **pullback score** (from 17 Dec 2026):

    score = RS3m/11 + (% from 52-week high)/9 − (yesterday's % change)/1.5 − ATR%/0.6 − (ATRs above the 20-day average)/0.7

It buys leaders on a down day: strong 3-month trend near the 52-week high (Jegadeesh & Titman, 1993;
George & Hwang, 2004), a fall in the last session (one-day reversal, Jegadeesh, 1990), calm and not
stretched (Ang et al., 2006). Each divisor is that input's typical spread across the daily screen, so
the five weigh about equally. Why it changed (§12): over Sep–Dec 2026 the old score
(RS3m + RS1m − 6 × max(0, ATRs above the 20-day average − 1)) had no edge for a one-session hold,
because 1-month strength predicted the next day *negatively*; the pullback score beat it in India
in both halves of the sample and roughly matched it in the US. There is no judgment in the choice. Skip a ranked stock **only** if it reports earnings during or just before
the session, is on an NSE ASM/GSM surveillance list or the F&O ban list, or would be a third pick
from one sector. Name each skip with its reason in the market's context as
`"chartSkipped": {"TICKER.NS": "reason"}`, then take the next stock. Fewer than 3 only if the
ranking runs out.

Still required: every hard check (§3), rule-based levels (§4), portfolio rules (§6), `risk` at
least `"Medium"`. Not required: a catalyst, or 3 news sources. One source is enough: the stock's
exchange or quote page (e.g. NSE or Yahoo Finance) for the price data used.

Fields: `"planB": true`, `"planBBasis": "chart"`. The thesis starts with "Chart-only:" and states
the trend in plain words (e.g. "up 23 pts more than the Nifty over 3 months, rising 50-day
average"). The three reasons give the trend, the relative strength and where the price sits
against the 20-day average, with figures. The market's context summary says it is a Chart-only list
and why. Like Plan B, Chart-only results are labelled in Results and excluded from rule tuning (§7).
`check_batch.py` enforces the ranking, skips, risk and labels, and fails a daily batch that leaves a
market without picks unless that market's context has `"closed": true` (an exchange holiday).

**Automatic fallback (added 4 Dec 2026 at the owner's request).** If no daily list exists for
today by 07:10 IST (the research routine didn't run), the free *Auto picks* GitHub Action
(`scripts/auto_picks.py`) publishes this Chart-only list itself, marked `"auto": true`. It
skips stocks with an earnings date today (Yahoo calendar) and the sector cap, uses
`data/holidays.json` for closed markets, and must pass `check_batch.py`. It can't check NSE
surveillance or F&O-ban lists, and its context summary says so.

## 11. SI Score gate and list sizes (from 17 Dec 2026)
`scripts/si_score.py` (run by the *Market data* Action after `learn.py`) rates every stock in the
snapshot 1–99 against its own market and writes `data/scores.js`. It blends five factor ranks,
each the average percentile of its metrics (value half against the market, half against the sector):

| Factor | Weight | Metrics | Evidence |
|---|---|---|---|
| Quality | 30% | 4-yr avg and minimum RoE, RoA, operating margin, years of positive FCF and profit, low debt/equity | Asness, Frazzini & Pedersen (2019); Novy-Marx (2013) |
| Value | 25% | earnings yield, forward earnings yield, FCF yield, book-to-price, dividend yield | Fama & French (1992); Lakonishok, Shleifer & Vishny (1994) |
| Momentum | 25% | 6-month return ÷ volatility (the NSE momentum-index method), 3-month RS, nearness to the 52-week high, trend alignment | Jegadeesh & Titman (1993); George & Hwang (2004) |
| Growth | 10% | revenue and profit CAGR, latest revenue growth | Asness, Frazzini & Pedersen (2019) |
| Safety | 10% | low ATR % (liquidity removed 17 Dec 2026, §12) | Ang et al. (2006); Frazzini & Pedersen (2014) |

A stock needs Quality and Momentum data to be rated. Value and momentum are negatively correlated,
so the blend is steadier than either alone (Asness, Moskowitz & Pedersen, 2013).

**Gate for trading picks** (`levels.py` shows it as a check; `check_batch.py` enforces it):

| | Daily | Weekly | Monthly |
|---|---|---|---|
| Minimum SI Score | 40 | 50 | 50 |
| Max picks per market | **3** | 5 | 5 |

Why: high-momentum junk (loss-makers, cash burners) is where short-term momentum fails hardest,
and the record (Results → Edge vs index) shows daily lists of 5 diluted the better ideas. Fewer, better.
When two candidates are otherwise equal, prefer the higher SI Score.

**SI Top 10** (long-term, the site's home view): per market, the ten highest-rated stocks with no red flag
(a loss-making year; negative FCF in 2+ years; debt/equity > 2 outside financials; no trailing earnings;
under ₹20 cr / $20M average daily value; ATR > 5%; below a falling trend), at most 3 per sector. It is a
model portfolio: equal weight, rebalanced on the first market-data run of each month, fixed in between;
a holding stays while it ranks in the top 30 (a buffer that cuts turnover, as NSE's factor indices do).
Every entry and exit is kept in `data/scores.js` → `ledger`, and its return is shown against the index.
It is research, not a recommendation to buy.

## 12. Evidence and honest scoring (from 17 Dec 2026)

**What the data says** (review of 17 Dec 2026: every market snapshot in the repo's history, Sep 29 –
Dec 15 2026, about 37,000 stock-days, point in time, nothing looked up later; plus real opening
prices for 130 published daily picks). Short sample, one market regime: treat these as the current
best evidence, not laws.
- **Next-day returns:** the only signal with a clear edge was **one-day reversal** (India: yesterday's
  biggest gainers lagged the next day, IC −0.07, t ≈ −3). 3-month momentum, the old chart score and
  52-week-high nearness had about zero edge for one session; 1-month strength was slightly negative.
- **20-day returns:** momentum and nearness to the 52-week high worked in India (IC +0.13 to +0.17);
  in the US momentum lost money in this window. **Low volatility** was the most consistent signal
  in both markets.
- **Levels:** for daily-screen stocks the next session touched +1.25 ATR only 7–10% of the time and
  −0.75 ATR 24%; across a grid of stops and targets expectancy hardly moved (±0.03 ATR), and
  tighter stops always lowered it. Selection, not levels, decides results. Hence §4's wider daily stop.
- **Scoring was flattering:** entering at the previous close credits the overnight gap, which no
  reader can trade. 17% of daily picks opened *above* the buy zone (India news picks: 43%), and those
  untradeable picks were scored at +1.0% on average (+2.2% for India news picks).
- **SI Score:** point in time, the SI Top 10 beat the equal-weight Indian universe by about 2.4% per
  20 days; the red-flag filter worked (flagged Indian stocks lagged by 0.5% per 20 days). In the US the
  liquidity part of Safety acted as a big-company bet and made the score negative, so it was removed (§11).

**Scoring rules** (`scripts/update_prices.py`, `follower()`): a pick's averages use the entry a reader
could actually get. Entry = the first session's open if it is inside the buy zone; otherwise a
buy-limit at the top of the zone, filled if the price trades down to it within 1 session (daily) or
2 sessions (weekly/monthly). A pick that opens below the zone, or never trades back into it, is
**Skipped** and left out of every average (shown with its gap). A session that opens beyond the stop
or target exits at the open. The legacy close-based fields stay in `data/prices.js` for comparison.

**India catalyst timing (daily):** news published after the previous close is mostly priced in at the
open. For India daily standard picks the catalyst must be at least one full session old and the stock
must have held its reaction (post-announcement drift, Bernard & Thomas, 1989), unless the routine
expects the opening gap to stay inside the buy zone and says why.

## References
- Bernard, V. & Thomas, J. (1989). Post-earnings-announcement drift. *Journal of Accounting Research*, 27.
- Jegadeesh, N. (1990). Evidence of predictable behavior of security returns. *Journal of Finance*, 45(3).
- Jegadeesh, N. & Titman, S. (1993). Returns to buying winners and selling losers. *Journal of Finance*, 48(1).
- Moskowitz, T. & Grinblatt, M. (1999). Do industries explain momentum? *Journal of Finance*, 54(4).
- Womack, K. (1996). Do brokerage analysts' recommendations have investment value? *Journal of Finance*, 51(1).
- Wilder, J. W. (1978). *New Concepts in Technical Trading Systems* (average true range).
- Asness, C., Moskowitz, T. & Pedersen, L. (2013). Value and momentum everywhere. *Journal of Finance*, 68(3).
- Asness, C., Frazzini, A. & Pedersen, L. (2019). Quality minus junk. *Review of Accounting Studies*, 24(1).
- George, T. & Hwang, C. (2004). The 52-week high and momentum investing. *Journal of Finance*, 59(5).
- Novy-Marx, R. (2013). The other side of value: the gross profitability premium. *Journal of Financial Economics*, 108(1).
- Fama, E. & French, K. (1992). The cross-section of expected stock returns. *Journal of Finance*, 47(2).
- Ang, A., Hodrick, R., Xing, Y. & Zhang, X. (2006). The cross-section of volatility and expected returns. *Journal of Finance*, 61(1).
- NSE Indices, Nifty200 Momentum 30 methodology (6- and 12-month returns adjusted for volatility).
- Lou, D., Polk, C. & Skouras, S. (2019). A tug of war: overnight versus intraday expected returns. *Journal of Financial Economics*, 134(1).
