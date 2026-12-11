// Source of truth for every batch of picks, newest first.
// scripts/update_prices.py parses the object assigned to window.PICKS as JSON,
// so keep it valid JSON: double quotes, no trailing commas, no comments inside.
window.PICKS = {
  "batches": [
    {
      "id": "2026-12-11-daily",
      "horizon": "daily",
      "date": "2026-12-11",
      "horizonDays": 1,
      "expires": "2026-12-11",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7046.57,
          "summary": "Risk-off: the S&P 500 closed at 7,046.57 on 2026-12-10 (−2.9%), well below its 50-day (7,522) and 200-day (7,373) averages. This is a Plan B list (max 3 in risk-off): no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). Only 69 stocks passed the daily screen after the sell-off. The learned daily US target (1.12 ATR) is in force."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25719.45,
          "summary": "Risk-on: the Nifty 50 closed at 25,719.45 on 2026-12-10 (−0.9%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {
            "MAHABANK.NS": "third Financial Services stock after PNB and Bank of India (max 2 per sector)"
          }
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "IDXX",
          "yahoo": "IDXX",
          "name": "Idexx Laboratories",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 707.59,
          "refDate": "2026-12-10",
          "buyLow": 699.93,
          "buyHigh": 711.42,
          "target": 727.21,
          "stop": 691.32,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a pet-diagnostics leader sitting right on its 20-day average after the market sell-off.",
          "reasons": [
            "Up 48.2 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $707.59 on 2026-12-10, 0.1 ATR above its 20-day average ($706.30).",
            "Fell 1.6% on 10 Dec as the S&P 500 dropped 2.9% to 7,046.57; it remains one of the strongest S&P 500 stocks on 3-month relative strength."
          ],
          "data": [
            [
              "Close (12/10)",
              "$707.59"
            ],
            [
              "3-month vs index",
              "+48.2 pts"
            ],
            [
              "20-day avg",
              "$706.30"
            ],
            [
              "10/12 move",
              "-1.6%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The US market fell sharply yesterday and could stay volatile; size small.",
          "sources": [
            [
              "Yahoo Finance – Idexx Laboratories (IDXX) quote",
              "https://finance.yahoo.com/quote/IDXX/"
            ],
            [
              "IDEXX Laboratories – Investor relations",
              "https://ir.idexx.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ]
        },
        {
          "market": "US",
          "symbol": "CBOE",
          "yahoo": "CBOE",
          "name": "Cboe Global Markets",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 373.58,
          "refDate": "2026-12-10",
          "buyLow": 369.13,
          "buyHigh": 375.81,
          "target": 384.99,
          "stop": 364.12,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): an exchange operator, which tends to benefit from volatile markets, near its 20-day average.",
          "reasons": [
            "Up 40.9 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $373.58 on 2026-12-10, 0.6 ATR above its 20-day average ($367.47).",
            "Fell 2.7% on 10 Dec as the S&P 500 dropped 2.9% to 7,046.57; exchange volumes typically rise when markets swing."
          ],
          "data": [
            [
              "Close (12/10)",
              "$373.58"
            ],
            [
              "3-month vs index",
              "+40.9 pts"
            ],
            [
              "20-day avg",
              "$367.47"
            ],
            [
              "10/12 move",
              "-2.7%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The US market fell sharply yesterday and could stay volatile; size small.",
          "sources": [
            [
              "Yahoo Finance – Cboe Global Markets (CBOE) quote",
              "https://finance.yahoo.com/quote/CBOE/"
            ],
            [
              "Cboe Global Markets – Investor relations",
              "https://ir.cboe.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ]
        },
        {
          "market": "US",
          "symbol": "TYL",
          "yahoo": "TYL",
          "name": "Tyler Technologies",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 418.65,
          "refDate": "2026-12-10",
          "buyLow": 413.7,
          "buyHigh": 421.12,
          "target": 431.33,
          "stop": 408.14,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a public-sector software leader sitting right on its 20-day average.",
          "reasons": [
            "Up 32.3 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $418.65 on 2026-12-10, 0.1 ATR above its 20-day average ($417.24).",
            "Fell 0.9% on 10 Dec as the S&P 500 dropped 2.9% to 7,046.57; its steady government-software revenue has kept it ahead of the index over 3 months."
          ],
          "data": [
            [
              "Close (12/10)",
              "$418.65"
            ],
            [
              "3-month vs index",
              "+32.3 pts"
            ],
            [
              "20-day avg",
              "$417.24"
            ],
            [
              "10/12 move",
              "-0.9%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The US market fell sharply yesterday and could stay volatile; size small.",
          "sources": [
            [
              "Yahoo Finance – Tyler Technologies (TYL) quote",
              "https://finance.yahoo.com/quote/TYL/"
            ],
            [
              "Tyler Technologies – Investor relations",
              "https://investors.tylertech.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ]
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 151.18,
          "refDate": "2026-12-10",
          "buyLow": 149.45,
          "buyHigh": 152.05,
          "target": 156.15,
          "stop": 147.5,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 23 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹151.18 on 2026-12-10, above a rising 50-day average (₹131.38).",
            "Relative strength: +22.6 pts vs the Nifty 50 over 3 months and +11.7 pts over 1 month.",
            "Position: 0.5 ATR above its 20-day average (₹149.11), not stretched."
          ],
          "data": [
            [
              "Close (12/10)",
              "₹151.18"
            ],
            [
              "3-month vs index",
              "+22.6 pts"
            ],
            [
              "1-month vs index",
              "+11.7 pts"
            ],
            [
              "vs 20-day avg",
              "+0.5 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ]
        },
        {
          "market": "IN",
          "symbol": "BANKINDIA",
          "yahoo": "BANKINDIA.NS",
          "name": "Bank of India",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 178.45,
          "refDate": "2026-12-10",
          "buyLow": 176.15,
          "buyHigh": 179.6,
          "target": 185.1,
          "stop": 173.5,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 17 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹178.45 on 2026-12-10, above a rising 50-day average (₹146.12).",
            "Relative strength: +17.5 pts vs the Nifty 50 over 3 months and +20.4 pts over 1 month.",
            "Position: 2.5 ATR above its 20-day average (₹163.94), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/10)",
              "₹178.45"
            ],
            [
              "3-month vs index",
              "+17.5 pts"
            ],
            [
              "1-month vs index",
              "+20.4 pts"
            ],
            [
              "vs 20-day avg",
              "+2.5 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Bank of India (BANKINDIA.NS) quote",
              "https://finance.yahoo.com/quote/BANKINDIA.NS/"
            ]
          ]
        },
        {
          "market": "IN",
          "symbol": "MEESHO",
          "yahoo": "MEESHO.NS",
          "name": "Meesho Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 264.75,
          "refDate": "2026-12-10",
          "buyLow": 260.6,
          "buyHigh": 266.8,
          "target": 276.65,
          "stop": 255.95,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 18 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #4 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹264.75 on 2026-12-10, above a rising 50-day average (₹240.48).",
            "Relative strength: +17.7 pts vs the Nifty 50 over 3 months and +8.3 pts over 1 month.",
            "Position: 0.5 ATR above its 20-day average (₹260.12), not stretched."
          ],
          "data": [
            [
              "Close (12/10)",
              "₹264.75"
            ],
            [
              "3-month vs index",
              "+17.7 pts"
            ],
            [
              "1-month vs index",
              "+8.3 pts"
            ],
            [
              "vs 20-day avg",
              "+0.5 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Meesho Ltd. (MEESHO.NS) quote",
              "https://finance.yahoo.com/quote/MEESHO.NS/"
            ]
          ]
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
          "https://finance.yahoo.com/quote/PNB.NS/"
        ]
      ]
    },
    {
      "id": "2026-12-10-daily",
      "horizon": "daily",
      "date": "2026-12-10",
      "horizonDays": 1,
      "expires": "2026-12-10",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7258.07,
          "summary": "Risk-off: the S&P 500 closed at 7,258.07 on 2026-12-09 (flat on the Fed decision day), below its 50-day (7,534) and 200-day (7,373) averages. This is a Plan B list (max 3 in risk-off): no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). SharkNinja again tops the chart score but has no news within 3 days and is 1.4 ATR above its 20-day average, beyond the Plan B entry limit. The learned daily US target (1.12 ATR) is in force. Costco reports after today's close."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25963.35,
          "summary": "Risk-on: the Nifty 50 closed at 25,963.35 on 2026-12-09 (+0.1%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "MAR",
          "yahoo": "MAR",
          "name": "Marriott International",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 426.33,
          "refDate": "2026-12-09",
          "buyLow": 422.89,
          "buyHigh": 428.05,
          "target": 435.14,
          "stop": 419.03,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a hotel leader sitting just above its 20-day average.",
          "reasons": [
            "Up 34.0 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $426.33 on 2026-12-09, 0.5 ATR above its 20-day average ($422.39).",
            "Fell 1.3% on 9 Dec while the S&P 500 finished flat at 7,258.07 on Fed day; year-end travel demand is a seasonal tailwind."
          ],
          "data": [
            [
              "Close (12/09)",
              "$426.33"
            ],
            [
              "3-month vs index",
              "+34.0 pts"
            ],
            [
              "20-day avg",
              "$422.39"
            ],
            [
              "09/12 move",
              "-1.3%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Broadcom and Adobe reported after yesterday's close and Costco reports after today's, which can sway the wider market.",
          "sources": [
            [
              "Yahoo Finance – Marriott International (MAR) quote",
              "https://finance.yahoo.com/quote/MAR/"
            ],
            [
              "Marriott International – Investor relations",
              "https://marriott.gcs-web.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 426.33,
            "date": "2026-12-09",
            "researchPrice": 426.33,
            "researchDate": "2026-12-09",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $609M (min $50M), price $426.33"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $422.39"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+51.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.02% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.02,
            "sma20": 422.39,
            "sma50": 401.97,
            "sma200": 368.03,
            "rs1m": 6.07,
            "rs3m": 33.95,
            "fromHigh52": -2.1,
            "fromLow52": 51.16,
            "avgValue20": 609244711,
            "extAtr": 0.46
          }
        },
        {
          "market": "US",
          "symbol": "DLTR",
          "yahoo": "DLTR",
          "name": "Dollar Tree",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 145.84,
          "refDate": "2026-12-09",
          "buyLow": 143.54,
          "buyHigh": 146.99,
          "target": 151.73,
          "stop": 140.96,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a discount-retail leader sitting right on its 20-day average after reporting its quarter in early December.",
          "reasons": [
            "Up 27.3 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $145.84 on 2026-12-09, 0.1 ATR above its 20-day average ($145.03).",
            "Fell 2.7% on 9 Dec while the S&P 500 finished flat at 7,258.07 on Fed day; discount retailers tend to hold up when shoppers trade down."
          ],
          "data": [
            [
              "Close (12/09)",
              "$145.84"
            ],
            [
              "3-month vs index",
              "+27.3 pts"
            ],
            [
              "20-day avg",
              "$145.03"
            ],
            [
              "09/12 move",
              "-2.7%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Broadcom and Adobe reported after yesterday's close and Costco reports after today's, which can sway the wider market.",
          "sources": [
            [
              "Yahoo Finance – Dollar Tree (DLTR) quote",
              "https://finance.yahoo.com/quote/DLTR/"
            ],
            [
              "Dollar Tree – Investor relations",
              "https://corporate.dollartree.com/investors"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 145.84,
            "date": "2026-12-09",
            "researchPrice": 145.84,
            "researchDate": "2026-12-09",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $360M (min $50M), price $145.84"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $145.03"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+69.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.94% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.94,
            "sma20": 145.03,
            "sma50": 133.33,
            "sma200": 118.93,
            "rs1m": 10.14,
            "rs3m": 27.3,
            "fromHigh52": -7.1,
            "fromLow52": 69.82,
            "avgValue20": 360210417,
            "extAtr": 0.14
          }
        },
        {
          "market": "US",
          "symbol": "ROP",
          "yahoo": "ROP",
          "name": "Roper Technologies",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 483.73,
          "refDate": "2026-12-09",
          "buyLow": 478.79,
          "buyHigh": 486.2,
          "target": 496.39,
          "stop": 473.23,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a vertical-software leader resting just above its 20-day average.",
          "reasons": [
            "Up 28.9 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $483.73 on 2026-12-09, 0.4 ATR above its 20-day average ($478.92).",
            "Fell 0.6% on 9 Dec while the S&P 500 finished flat at 7,258.07 on Fed day; it has outpaced the S&P 500 by about 29 pts over 3 months."
          ],
          "data": [
            [
              "Close (12/09)",
              "$483.73"
            ],
            [
              "3-month vs index",
              "+28.9 pts"
            ],
            [
              "20-day avg",
              "$478.92"
            ],
            [
              "09/12 move",
              "-0.6%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Broadcom and Adobe reported after yesterday's close and Costco reports after today's, which can sway the wider market.",
          "sources": [
            [
              "Yahoo Finance – Roper Technologies (ROP) quote",
              "https://finance.yahoo.com/quote/ROP/"
            ],
            [
              "Roper Technologies – Investor relations",
              "https://ir.ropertech.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 483.73,
            "date": "2026-12-09",
            "researchPrice": 483.73,
            "researchDate": "2026-12-09",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $335M (min $50M), price $483.73"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $478.92"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+58.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.55% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.55,
            "sma20": 478.92,
            "sma50": 439.53,
            "sma200": 380.64,
            "rs1m": 6.43,
            "rs3m": 28.88,
            "fromHigh52": -4.63,
            "fromLow52": 58.1,
            "avgValue20": 335016339,
            "extAtr": 0.39
          }
        },
        {
          "market": "IN",
          "symbol": "LAURUSLABS",
          "yahoo": "LAURUSLABS.NS",
          "name": "Laurus Labs Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 2715.5,
          "refDate": "2026-12-09",
          "buyLow": 2681.75,
          "buyHigh": 2732.35,
          "target": 2812.5,
          "stop": 2643.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 39 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹2,715.50 on 2026-12-09, above a rising 50-day average (₹2,262.71).",
            "Relative strength: +38.9 pts vs the Nifty 50 over 3 months and +12.3 pts over 1 month.",
            "Position: 2.8 ATR above its 20-day average (₹2,480.05), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/09)",
              "₹2,715.50"
            ],
            [
              "3-month vs index",
              "+38.9 pts"
            ],
            [
              "1-month vs index",
              "+12.3 pts"
            ],
            [
              "vs 20-day avg",
              "+2.8 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Laurus Labs Ltd. (LAURUSLABS.NS) quote",
              "https://finance.yahoo.com/quote/LAURUSLABS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 2715.5,
            "date": "2026-12-09",
            "researchPrice": 2715.5,
            "researchDate": "2026-12-09",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹669 cr (min ₹100 cr), price ₹2,715.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2480.05"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +12.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+195.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.11% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.11,
            "sma20": 2480.05,
            "sma50": 2262.71,
            "sma200": 1636.43,
            "rs1m": 12.32,
            "rs3m": 38.94,
            "fromHigh52": -2.2,
            "fromLow52": 195.82,
            "avgValue20": 6687292698,
            "extAtr": 2.79
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 153.52,
          "refDate": "2026-12-09",
          "buyLow": 151.75,
          "buyHigh": 154.4,
          "target": 158.55,
          "stop": 149.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 23 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹153.52 on 2026-12-09, above a rising 50-day average (₹130.69).",
            "Relative strength: +22.6 pts vs the Nifty 50 over 3 months and +17.6 pts over 1 month.",
            "Position: 1.1 ATR above its 20-day average (₹148.47), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/09)",
              "₹153.52"
            ],
            [
              "3-month vs index",
              "+22.6 pts"
            ],
            [
              "1-month vs index",
              "+17.6 pts"
            ],
            [
              "vs 20-day avg",
              "+1.1 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 153.52,
            "date": "2026-12-09",
            "researchPrice": 153.52,
            "researchDate": "2026-12-09",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹595 cr (min ₹100 cr), price ₹153.52"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹148.47"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +17.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+55.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.85% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.85,
            "sma20": 148.47,
            "sma50": 130.69,
            "sma200": 116.61,
            "rs1m": 17.58,
            "rs3m": 22.57,
            "fromHigh52": -1.9,
            "fromLow52": 55.86,
            "avgValue20": 5949643526,
            "extAtr": 1.15
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12628.0,
          "refDate": "2026-12-09",
          "buyLow": 12504.65,
          "buyHigh": 12689.65,
          "target": 12982.6,
          "stop": 12365.9,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 30 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹12,628.00 on 2026-12-09, above a rising 50-day average (₹10,452.39).",
            "Relative strength: +30.1 pts vs the Nifty 50 over 3 months and +18.6 pts over 1 month.",
            "Position: 2.6 ATR above its 20-day average (₹11,825.73), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/09)",
              "₹12,628.00"
            ],
            [
              "3-month vs index",
              "+30.1 pts"
            ],
            [
              "1-month vs index",
              "+18.6 pts"
            ],
            [
              "vs 20-day avg",
              "+2.6 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories Ltd. (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 12628.0,
            "date": "2026-12-09",
            "researchPrice": 12628.0,
            "researchDate": "2026-12-09",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹849 cr (min ₹100 cr), price ₹12,628.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹11825.73"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +18.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+123.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.44% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.44,
            "sma20": 11825.73,
            "sma50": 10452.39,
            "sma200": 8000.48,
            "rs1m": 18.63,
            "rs3m": 30.13,
            "fromHigh52": -2.79,
            "fromLow52": 123.6,
            "avgValue20": 8491438649,
            "extAtr": 2.6
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
          "https://finance.yahoo.com/quote/PNB.NS/"
        ]
      ]
    },
    {
      "id": "2026-12-09-daily",
      "horizon": "daily",
      "date": "2026-12-09",
      "horizonDays": 1,
      "expires": "2026-12-09",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7257.08,
          "summary": "Risk-off: the S&P 500 closed at 7,257.08 on 2026-12-08 (+0.5%), below its 50-day (7,542) and 200-day (7,371) averages. This is a Plan B list (max 3 in risk-off): no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). SharkNinja tops the chart score, but its last news (a 1 Dec product launch) is too old for a daily pick and it is 2.2 ATR above its 20-day average, too stretched for Plan B. The learned daily US target (1.12 ATR) is in force. The Fed announces its rate decision at 2 p.m. ET today."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25935.35,
          "summary": "Risk-on: the Nifty 50 closed at 25,935.35 on 2026-12-08 (+0.1%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "PTC",
          "yahoo": "PTC",
          "name": "PTC Inc.",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 196.9,
          "refDate": "2026-12-08",
          "buyLow": 196.43,
          "buyHigh": 197.13,
          "target": 199.74,
          "stop": 194.82,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a design-software leader holding close to its 20-day average.",
          "reasons": [
            "Up 57.7 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $196.90 on 2026-12-08, 0.6 ATR above its 20-day average ($196.21).",
            "Rose 0.4% on 8 Dec as the S&P 500 rose 0.5% to 7,257.08; it is up more than 57 pts on the S&P 500 over 3 months."
          ],
          "data": [
            [
              "Close (12/08)",
              "$196.90"
            ],
            [
              "3-month vs index",
              "+57.7 pts"
            ],
            [
              "20-day avg",
              "$196.21"
            ],
            [
              "08/12 move",
              "+0.4%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed announces its rate decision today (9 Dec, 2 p.m. ET), mid-session, which can move the whole market. Its buy zone is very narrow.",
          "sources": [
            [
              "Yahoo Finance – PTC Inc. (PTC) quote",
              "https://finance.yahoo.com/quote/PTC/"
            ],
            [
              "PTC – Investor relations",
              "https://investor.ptc.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 196.9,
            "date": "2026-12-08",
            "researchPrice": 196.9,
            "researchDate": "2026-12-08",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $287M (min $50M), price $196.9"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $196.21"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+81.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 0.59% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.51 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 0.59,
            "sma20": 196.21,
            "sma50": 190.79,
            "sma200": 152.02,
            "rs1m": 2.56,
            "rs3m": 57.74,
            "fromHigh52": -0.13,
            "fromLow52": 81.47,
            "avgValue20": 287316869,
            "extAtr": 0.59
          }
        },
        {
          "market": "US",
          "symbol": "MTD",
          "yahoo": "MTD",
          "name": "Mettler Toledo",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 1718.87,
          "refDate": "2026-12-08",
          "buyLow": 1702.48,
          "buyHigh": 1727.07,
          "target": 1760.88,
          "stop": 1684.03,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a lab-instruments leader sitting right on its 20-day average.",
          "reasons": [
            "Up 38.2 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $1,718.87 on 2026-12-08, 0.2 ATR above its 20-day average ($1,710.46).",
            "Rose 0.9% on 8 Dec as the S&P 500 rose 0.5% to 7,257.08; life-science tools have been among the market's leaders since October."
          ],
          "data": [
            [
              "Close (12/08)",
              "$1,718.87"
            ],
            [
              "3-month vs index",
              "+38.2 pts"
            ],
            [
              "20-day avg",
              "$1,710.46"
            ],
            [
              "08/12 move",
              "+0.9%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed announces its rate decision today (9 Dec, 2 p.m. ET), mid-session, which can move the whole market.",
          "sources": [
            [
              "Yahoo Finance – Mettler Toledo (MTD) quote",
              "https://finance.yahoo.com/quote/MTD/"
            ],
            [
              "Mettler-Toledo – Investor relations",
              "https://investor.mt.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1718.87,
            "date": "2026-12-08",
            "researchPrice": 1718.87,
            "researchDate": "2026-12-08",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $243M (min $50M), price $1,718.87"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $1710.46"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +1.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+68.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.38% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.38,
            "sma20": 1710.46,
            "sma50": 1658.93,
            "sma200": 1378.16,
            "rs1m": 1.43,
            "rs3m": 38.18,
            "fromHigh52": -4.86,
            "fromLow52": 68.01,
            "avgValue20": 242898974,
            "extAtr": 0.21
          }
        },
        {
          "market": "US",
          "symbol": "DD",
          "yahoo": "DD",
          "name": "DuPont",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 155.98,
          "refDate": "2026-12-08",
          "buyLow": 154.32,
          "buyHigh": 156.81,
          "target": 160.22,
          "stop": 152.46,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a materials leader resting just above its 20-day average.",
          "reasons": [
            "Up 26.9 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $155.98 on 2026-12-08, 0.5 ATR above its 20-day average ($154.13).",
            "Fell 0.9% on 8 Dec while the S&P 500 rose 0.5% to 7,257.08; it has held its 3-month gains through the market's pullback."
          ],
          "data": [
            [
              "Close (12/08)",
              "$155.98"
            ],
            [
              "3-month vs index",
              "+26.9 pts"
            ],
            [
              "20-day avg",
              "$154.13"
            ],
            [
              "08/12 move",
              "-0.9%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed announces its rate decision today (9 Dec, 2 p.m. ET), mid-session, which can move the whole market.",
          "sources": [
            [
              "Yahoo Finance – DuPont (DD) quote",
              "https://finance.yahoo.com/quote/DD/"
            ],
            [
              "DuPont – Investor relations",
              "https://www.investors.dupont.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 155.98,
            "date": "2026-12-08",
            "researchPrice": 155.98,
            "researchDate": "2026-12-08",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $207M (min $50M), price $155.98"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $154.13"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+29.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.65% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.65,
            "sma20": 154.13,
            "sma50": 143.24,
            "sma200": 140.13,
            "rs1m": 8.08,
            "rs3m": 26.91,
            "fromHigh52": -4.07,
            "fromLow52": 29.4,
            "avgValue20": 206511583,
            "extAtr": 0.45
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12705.0,
          "refDate": "2026-12-08",
          "buyLow": 12578.9,
          "buyHigh": 12768.05,
          "target": 13067.6,
          "stop": 12437.0,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 29 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹12,705.00 on 2026-12-08, above a rising 50-day average (₹10,391.87).",
            "Relative strength: +28.7 pts vs the Nifty 50 over 3 months and +19.6 pts over 1 month.",
            "Position: 3.0 ATR above its 20-day average (₹11,772.60), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/08)",
              "₹12,705.00"
            ],
            [
              "3-month vs index",
              "+28.7 pts"
            ],
            [
              "1-month vs index",
              "+19.6 pts"
            ],
            [
              "vs 20-day avg",
              "+3.0 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories Ltd. (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 12705.0,
            "date": "2026-12-08",
            "researchPrice": 12705.0,
            "researchDate": "2026-12-08",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹961 cr (min ₹100 cr), price ₹12,705.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹11772.6"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +19.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+125.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+3.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.48% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.48,
            "sma20": 11772.6,
            "sma50": 10391.87,
            "sma200": 7968.19,
            "rs1m": 19.59,
            "rs3m": 28.71,
            "fromHigh52": -2.19,
            "fromLow52": 124.97,
            "avgValue20": 9605771492,
            "extAtr": 2.96
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 150.1,
          "refDate": "2026-12-08",
          "buyLow": 148.35,
          "buyHigh": 151.0,
          "target": 155.15,
          "stop": 146.35,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 20 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹150.10 on 2026-12-08, above a rising 50-day average (₹129.96).",
            "Relative strength: +20.4 pts vs the Nifty 50 over 3 months and +13.3 pts over 1 month.",
            "Position: 0.6 ATR above its 20-day average (₹147.41), not stretched."
          ],
          "data": [
            [
              "Close (12/08)",
              "₹150.10"
            ],
            [
              "3-month vs index",
              "+20.4 pts"
            ],
            [
              "1-month vs index",
              "+13.3 pts"
            ],
            [
              "vs 20-day avg",
              "+0.6 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 150.1,
            "date": "2026-12-08",
            "researchPrice": 150.1,
            "researchDate": "2026-12-08",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹601 cr (min ₹100 cr), price ₹150.1"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹147.41"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +13.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+52.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.92% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.65 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.92,
            "sma20": 147.41,
            "sma50": 129.96,
            "sma200": 116.43,
            "rs1m": 13.33,
            "rs3m": 20.4,
            "fromHigh52": -4.08,
            "fromLow52": 52.39,
            "avgValue20": 6011196888,
            "extAtr": 0.61
          }
        },
        {
          "market": "IN",
          "symbol": "MEESHO",
          "yahoo": "MEESHO.NS",
          "name": "Meesho Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 274.75,
          "refDate": "2026-12-08",
          "buyLow": 270.55,
          "buyHigh": 276.85,
          "target": 286.8,
          "stop": 265.85,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 22 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹274.75 on 2026-12-08, above a rising 50-day average (₹238.70).",
            "Relative strength: +22.4 pts vs the Nifty 50 over 3 months and +11.9 pts over 1 month.",
            "Position: 1.6 ATR above its 20-day average (₹257.51), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/08)",
              "₹274.75"
            ],
            [
              "3-month vs index",
              "+22.4 pts"
            ],
            [
              "1-month vs index",
              "+11.9 pts"
            ],
            [
              "vs 20-day avg",
              "+1.6 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Meesho Ltd. (MEESHO.NS) quote",
              "https://finance.yahoo.com/quote/MEESHO.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 274.75,
            "date": "2026-12-08",
            "researchPrice": 274.75,
            "researchDate": "2026-12-08",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹820 cr (min ₹100 cr), price ₹274.75"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹257.51"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+118.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.81% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.81,
            "sma20": 257.51,
            "sma50": 238.7,
            "sma200": 195.08,
            "rs1m": 11.95,
            "rs3m": 22.36,
            "fromHigh52": -0.49,
            "fromLow52": 118.82,
            "avgValue20": 8198477350,
            "extAtr": 1.65
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
          "https://finance.yahoo.com/quote/PNB.NS/"
        ]
      ]
    },
    {
      "id": "2026-12-08-daily",
      "horizon": "daily",
      "date": "2026-12-08",
      "horizonDays": 1,
      "expires": "2026-12-08",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7222.54,
          "summary": "Risk-off: the S&P 500 closed at 7,222.54 on 2026-12-07 (−1.0%), below its 50-day (7,551) and now its 200-day (7,369) averages. This is a Plan B list (max 3 in risk-off): no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). Biogen ranks first on the chart score after its 3 Dec lupus-trial jump, but that news is 5 days old and it is 2.9 ATR above its 20-day average, too stretched for Plan B. The learned daily US target (1.12 ATR) is in force. The Fed meets 8–9 Dec."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25921.2,
          "summary": "Risk-on: the Nifty 50 closed at 25,921.20 on 2026-12-07 (+0.9%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "IDXX",
          "yahoo": "IDXX",
          "name": "Idexx Laboratories",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 718.38,
          "refDate": "2026-12-07",
          "buyLow": 710.24,
          "buyHigh": 722.45,
          "target": 739.25,
          "stop": 701.07,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a pet-diagnostics leader holding its November gains, sitting within 1 ATR of its 20-day average.",
          "reasons": [
            "Up 44.0 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $718.38 on 2026-12-07, 0.7 ATR above its 20-day average ($704.13).",
            "Fell 0.4% on 7 Dec while the S&P 500 fell 1.0% to 7,222.54; it remains one of the strongest S&P 500 stocks on 3-month relative strength."
          ],
          "data": [
            [
              "Close (12/07)",
              "$718.38"
            ],
            [
              "3-month vs index",
              "+44.0 pts"
            ],
            [
              "20-day avg",
              "$704.13"
            ],
            [
              "07/12 move",
              "-0.4%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed meets today and tomorrow (8–9 Dec), so the market may stay cautious.",
          "sources": [
            [
              "Yahoo Finance – Idexx Laboratories (IDXX) quote",
              "https://finance.yahoo.com/quote/IDXX/"
            ],
            [
              "IDEXX Laboratories – Investor relations",
              "https://ir.idexx.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 718.38,
            "date": "2026-12-07",
            "researchPrice": 718.38,
            "researchDate": "2026-12-07",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $361M (min $50M), price $718.38"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $704.13"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+43.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.83% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.83,
            "sma20": 704.13,
            "sma50": 619.39,
            "sma200": 577.31,
            "rs1m": 8.89,
            "rs3m": 43.97,
            "fromHigh52": -2.15,
            "fromLow52": 43.5,
            "avgValue20": 361441307,
            "extAtr": 0.7
          }
        },
        {
          "market": "US",
          "symbol": "VLTO",
          "yahoo": "VLTO",
          "name": "Veralto",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 119.25,
          "refDate": "2026-12-07",
          "buyLow": 118.29,
          "buyHigh": 119.73,
          "target": 121.72,
          "stop": 117.2,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a water-quality leader resting just above its 20-day average.",
          "reasons": [
            "Up 30.7 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $119.25 on 2026-12-07, 0.2 ATR above its 20-day average ($118.64).",
            "Fell 0.9% on 7 Dec while the S&P 500 fell 1.0% to 7,222.54; it has held near its 52-week high through the market's pullback."
          ],
          "data": [
            [
              "Close (12/07)",
              "$119.25"
            ],
            [
              "3-month vs index",
              "+30.7 pts"
            ],
            [
              "20-day avg",
              "$118.64"
            ],
            [
              "07/12 move",
              "-0.9%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed meets today and tomorrow (8–9 Dec), so the market may stay cautious.",
          "sources": [
            [
              "Yahoo Finance – Veralto (VLTO) quote",
              "https://finance.yahoo.com/quote/VLTO/"
            ],
            [
              "Veralto – Investor relations",
              "https://investors.veralto.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 119.25,
            "date": "2026-12-07",
            "researchPrice": 119.25,
            "researchDate": "2026-12-07",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $234M (min $50M), price $119.25"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $118.64"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+49.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.02% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.02,
            "sma20": 118.64,
            "sma50": 109.02,
            "sma200": 95.65,
            "rs1m": 4.1,
            "rs3m": 30.71,
            "fromHigh52": -2.25,
            "fromLow52": 49.01,
            "avgValue20": 233997083,
            "extAtr": 0.25
          }
        },
        {
          "market": "US",
          "symbol": "TSN",
          "yahoo": "TSN",
          "name": "Tyson Foods",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 64.0,
          "refDate": "2026-12-07",
          "buyLow": 63.34,
          "buyHigh": 64.33,
          "target": 65.69,
          "stop": 62.6,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a food-producer leader near its 20-day average after a target hit on 4 Dec.",
          "reasons": [
            "Up 28.3 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $64.00 on 2026-12-07, 0.9 ATR above its 20-day average ($62.48).",
            "Rose 0.8% on 7 Dec while the S&P 500 fell 1.0% to 7,222.54; defensive staples have held up as the index slid."
          ],
          "data": [
            [
              "Close (12/07)",
              "$64.00"
            ],
            [
              "3-month vs index",
              "+28.3 pts"
            ],
            [
              "20-day avg",
              "$62.48"
            ],
            [
              "07/12 move",
              "+0.8%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed meets today and tomorrow (8–9 Dec), so the market may stay cautious.",
          "sources": [
            [
              "Yahoo Finance – Tyson Foods (TSN) quote",
              "https://finance.yahoo.com/quote/TSN/"
            ],
            [
              "Tyson Foods – Investor relations",
              "https://ir.tyson.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 64.0,
            "date": "2026-12-07",
            "researchPrice": 64.0,
            "researchDate": "2026-12-07",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $276M (min $50M), price $64.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $62.48"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+28.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.57% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.57,
            "sma20": 62.48,
            "sma50": 57.8,
            "sma200": 59.39,
            "rs1m": 8.25,
            "rs3m": 28.3,
            "fromHigh52": -7.89,
            "fromLow52": 28.1,
            "avgValue20": 275862800,
            "extAtr": 0.93
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 151.8,
          "refDate": "2026-12-07",
          "buyLow": 150.05,
          "buyHigh": 152.65,
          "target": 156.8,
          "stop": 148.1,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 21 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹151.80 on 2026-12-07, above a rising 50-day average (₹129.32).",
            "Relative strength: +21.4 pts vs the Nifty 50 over 3 months and +15.8 pts over 1 month.",
            "Position: 1.3 ATR above its 20-day average (₹146.23), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/07)",
              "₹151.80"
            ],
            [
              "3-month vs index",
              "+21.4 pts"
            ],
            [
              "1-month vs index",
              "+15.8 pts"
            ],
            [
              "vs 20-day avg",
              "+1.3 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 151.8,
            "date": "2026-12-07",
            "researchPrice": 151.8,
            "researchDate": "2026-12-07",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹600 cr (min ₹100 cr), price ₹151.8"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹146.23"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +15.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+54.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.88% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.68 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.88,
            "sma20": 146.23,
            "sma50": 129.32,
            "sma200": 116.29,
            "rs1m": 15.82,
            "rs3m": 21.35,
            "fromHigh52": -3.0,
            "fromLow52": 54.11,
            "avgValue20": 5997188682,
            "extAtr": 1.28
          }
        },
        {
          "market": "IN",
          "symbol": "MEESHO",
          "yahoo": "MEESHO.NS",
          "name": "Meesho Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 268.65,
          "refDate": "2026-12-07",
          "buyLow": 264.4,
          "buyHigh": 270.75,
          "target": 280.8,
          "stop": 259.65,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 19 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹268.65 on 2026-12-07, above a rising 50-day average (₹237.94).",
            "Relative strength: +18.6 pts vs the Nifty 50 over 3 months and +11.5 pts over 1 month.",
            "Position: 1.2 ATR above its 20-day average (₹255.45), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/07)",
              "₹268.65"
            ],
            [
              "3-month vs index",
              "+18.6 pts"
            ],
            [
              "1-month vs index",
              "+11.5 pts"
            ],
            [
              "vs 20-day avg",
              "+1.2 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Meesho Ltd. (MEESHO.NS) quote",
              "https://finance.yahoo.com/quote/MEESHO.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 268.65,
            "date": "2026-12-07",
            "researchPrice": 268.65,
            "researchDate": "2026-12-07",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹810 cr (min ₹100 cr), price ₹268.65"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹255.45"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+114.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.94% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.94,
            "sma20": 255.45,
            "sma50": 237.94,
            "sma200": 194.47,
            "rs1m": 11.46,
            "rs3m": 18.57,
            "fromHigh52": -2.57,
            "fromLow52": 113.96,
            "avgValue20": 8096914579,
            "extAtr": 1.25
          }
        },
        {
          "market": "IN",
          "symbol": "MAHABANK",
          "yahoo": "MAHABANK.NS",
          "name": "Bank of Maharashtra",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 98.9,
          "refDate": "2026-12-07",
          "buyLow": 97.65,
          "buyHigh": 99.5,
          "target": 102.5,
          "stop": 96.25,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 12 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹98.90 on 2026-12-07, above a rising 50-day average (₹86.79).",
            "Relative strength: +11.6 pts vs the Nifty 50 over 3 months and +16.1 pts over 1 month.",
            "Position: 1.1 ATR above its 20-day average (₹95.53), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/07)",
              "₹98.90"
            ],
            [
              "3-month vs index",
              "+11.6 pts"
            ],
            [
              "1-month vs index",
              "+16.1 pts"
            ],
            [
              "vs 20-day avg",
              "+1.1 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Bank of Maharashtra (MAHABANK.NS) quote",
              "https://finance.yahoo.com/quote/MAHABANK.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 98.9,
            "date": "2026-12-07",
            "researchPrice": 98.9,
            "researchDate": "2026-12-07",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹219 cr (min ₹100 cr), price ₹98.9"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹95.53"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +16.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+78.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.16% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.69 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.16,
            "sma20": 95.53,
            "sma50": 86.79,
            "sma200": 80.25,
            "rs1m": 16.05,
            "rs3m": 11.63,
            "fromHigh52": -2.48,
            "fromLow52": 78.17,
            "avgValue20": 2191944493,
            "extAtr": 1.08
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
          "https://finance.yahoo.com/quote/PNB.NS/"
        ]
      ]
    },
    {
      "id": "2026-12-07-daily",
      "horizon": "daily",
      "date": "2026-12-07",
      "horizonDays": 1,
      "expires": "2026-12-07",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7297.07,
          "summary": "Risk-off: the S&P 500 closed at 7,297.07 on 2026-12-04 (−1.5%, after the November jobs report), below its 50-day average. This is a Plan B list (max 3 in risk-off): no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). The learned daily US target (1.12 ATR) is in force. The Fed meets 8–9 Dec."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25698.9,
          "summary": "Risk-on: the Nifty 50 closed at 25,698.90 on 2026-12-04 (+0.2%, after the RBI raised the repo rate 50 bps to 6.00%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "VTRS",
          "yahoo": "VTRS",
          "name": "Viatris",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 20.46,
          "refDate": "2026-12-04",
          "buyLow": 20.23,
          "buyHigh": 20.58,
          "target": 21.05,
          "stop": 19.97,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a generic-drug maker in a strong 3-month uptrend, resting just above its 20-day average.",
          "reasons": [
            "Up 26.7 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $20.46 on 2026-12-04, 0.4 ATR above its 20-day average ($20.20).",
            "Rose 3.0% on 4 Dec while the S&P 500 fell 1.5% to 7,297.07 after the jobs report; health care has led the market since mid-October."
          ],
          "data": [
            [
              "Close (12/04)",
              "$20.46"
            ],
            [
              "3-month vs index",
              "+26.7 pts"
            ],
            [
              "20-day avg",
              "$20.20"
            ],
            [
              "04/12 move",
              "+3.0%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed meets 8–9 Dec, so the market may stay cautious.",
          "sources": [
            [
              "Yahoo Finance – Viatris (VTRS) quote",
              "https://finance.yahoo.com/quote/VTRS/"
            ],
            [
              "Viatris – Investor relations",
              "https://investor.viatris.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 20.46,
            "date": "2026-12-04",
            "researchPrice": 20.46,
            "researchDate": "2026-12-04",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $206M (min $50M), price $20.46"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $20.2"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+91.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.83% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.48 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.83,
            "sma20": 20.2,
            "sma50": 18.99,
            "sma200": 16.59,
            "rs1m": 11.54,
            "rs3m": 26.67,
            "fromHigh52": -3.49,
            "fromLow52": 91.75,
            "avgValue20": 206288962,
            "extAtr": 0.44
          }
        },
        {
          "market": "US",
          "symbol": "LLY",
          "yahoo": "LLY",
          "name": "Lilly (Eli)",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 1424.07,
          "refDate": "2026-12-04",
          "buyLow": 1407.3,
          "buyHigh": 1432.46,
          "target": 1467.04,
          "stop": 1388.43,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a large-cap drug leader near its 20-day average.",
          "reasons": [
            "Up 29.4 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $1,424.07 on 2026-12-04, 0.6 ATR above its 20-day average ($1,399.41).",
            "Rose 2.4% on 4 Dec while the S&P 500 fell 1.5% to 7,297.07 after the jobs report; Wells Fargo upgraded it to Overweight on 2 Dec alongside Amgen, but that is now too old to count as a daily catalyst."
          ],
          "data": [
            [
              "Close (12/04)",
              "$1,424.07"
            ],
            [
              "3-month vs index",
              "+29.4 pts"
            ],
            [
              "20-day avg",
              "$1,399.41"
            ],
            [
              "04/12 move",
              "+2.4%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed meets 8–9 Dec, so the market may stay cautious.",
          "sources": [
            [
              "Yahoo Finance – Eli Lilly (LLY) quote",
              "https://finance.yahoo.com/quote/LLY/"
            ],
            [
              "Eli Lilly – Investor relations",
              "https://investor.lilly.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1424.07,
            "date": "2026-12-04",
            "researchPrice": 1424.07,
            "researchDate": "2026-12-04",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $4,291M (min $50M), price $1,424.07"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $1399.41"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +5.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+67.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.94% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.94,
            "sma20": 1399.41,
            "sma50": 1310.28,
            "sma200": 1134.16,
            "rs1m": 5.52,
            "rs3m": 29.36,
            "fromHigh52": -3.47,
            "fromLow52": 67.44,
            "avgValue20": 4291323568,
            "extAtr": 0.59
          }
        },
        {
          "market": "US",
          "symbol": "MAR",
          "yahoo": "MAR",
          "name": "Marriott International",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 423.03,
          "refDate": "2026-12-04",
          "buyLow": 419.63,
          "buyHigh": 424.73,
          "target": 431.75,
          "stop": 415.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a hotel leader sitting right on its 20-day average.",
          "reasons": [
            "Up 31.2 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $423.03 on 2026-12-04, 0.2 ATR above its 20-day average ($421.27).",
            "Fell 0.2% on 4 Dec while the S&P 500 fell 1.5% to 7,297.07 after the jobs report; year-end travel demand is a seasonal tailwind."
          ],
          "data": [
            [
              "Close (12/04)",
              "$423.03"
            ],
            [
              "3-month vs index",
              "+31.2 pts"
            ],
            [
              "20-day avg",
              "$421.27"
            ],
            [
              "04/12 move",
              "-0.2%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The Fed meets 8–9 Dec, so the market may stay cautious.",
          "sources": [
            [
              "Yahoo Finance – Marriott International (MAR) quote",
              "https://finance.yahoo.com/quote/MAR/"
            ],
            [
              "Marriott International – Investor relations",
              "https://marriott.gcs-web.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 423.03,
            "date": "2026-12-04",
            "researchPrice": 423.03,
            "researchDate": "2026-12-04",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $615M (min $50M), price $423.03"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $421.27"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+50.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.01% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.01,
            "sma20": 421.27,
            "sma50": 397.73,
            "sma200": 366.77,
            "rs1m": 4.66,
            "rs3m": 31.17,
            "fromHigh52": -2.37,
            "fromLow52": 49.99,
            "avgValue20": 615180178,
            "extAtr": 0.21
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 149.1,
          "refDate": "2026-12-04",
          "buyLow": 147.3,
          "buyHigh": 150.0,
          "target": 154.25,
          "stop": 145.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 23 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹149.10 on 2026-12-04, above a rising 50-day average (₹128.63).",
            "Relative strength: +22.6 pts vs the Nifty 50 over 3 months and +15.3 pts over 1 month.",
            "Position: 0.9 ATR above its 20-day average (₹144.94), not stretched."
          ],
          "data": [
            [
              "Close (12/04)",
              "₹149.10"
            ],
            [
              "3-month vs index",
              "+22.6 pts"
            ],
            [
              "1-month vs index",
              "+15.3 pts"
            ],
            [
              "vs 20-day avg",
              "+0.9 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 149.1,
            "date": "2026-12-04",
            "researchPrice": 149.1,
            "researchDate": "2026-12-04",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹600 cr (min ₹100 cr), price ₹149.1"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹144.94"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +15.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+51.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.99% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.99,
            "sma20": 144.94,
            "sma50": 128.63,
            "sma200": 116.14,
            "rs1m": 15.32,
            "rs3m": 22.57,
            "fromHigh52": -4.72,
            "fromLow52": 51.37,
            "avgValue20": 6003204968,
            "extAtr": 0.93
          }
        },
        {
          "market": "IN",
          "symbol": "MEESHO",
          "yahoo": "MEESHO.NS",
          "name": "Meesho Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 268.7,
          "refDate": "2026-12-04",
          "buyLow": 264.45,
          "buyHigh": 270.8,
          "target": 280.9,
          "stop": 259.65,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 24 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹268.70 on 2026-12-04, above a rising 50-day average (₹237.37).",
            "Relative strength: +24.1 pts vs the Nifty 50 over 3 months and +12.6 pts over 1 month.",
            "Position: 1.4 ATR above its 20-day average (₹253.69), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/04)",
              "₹268.70"
            ],
            [
              "3-month vs index",
              "+24.1 pts"
            ],
            [
              "1-month vs index",
              "+12.6 pts"
            ],
            [
              "vs 20-day avg",
              "+1.4 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Meesho Ltd. (MEESHO.NS) quote",
              "https://finance.yahoo.com/quote/MEESHO.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 268.7,
            "date": "2026-12-04",
            "researchPrice": 268.7,
            "researchDate": "2026-12-04",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹808 cr (min ₹100 cr), price ₹268.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹253.69"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +12.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+114.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.95% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.66 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.95,
            "sma20": 253.69,
            "sma50": 237.37,
            "sma200": 193.9,
            "rs1m": 12.62,
            "rs3m": 24.15,
            "fromHigh52": -2.48,
            "fromLow52": 114.0,
            "avgValue20": 8076016512,
            "extAtr": 1.41
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1240.7,
          "refDate": "2026-12-04",
          "buyLow": 1223.6,
          "buyHigh": 1249.25,
          "target": 1289.95,
          "stop": 1204.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 15 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,240.70 on 2026-12-04, above a rising 50-day average (₹1,087.22).",
            "Relative strength: +15.3 pts vs the Nifty 50 over 3 months and +14.9 pts over 1 month.",
            "Position: 0.8 ATR above its 20-day average (₹1,204.70), not stretched."
          ],
          "data": [
            [
              "Close (12/04)",
              "₹1,240.70"
            ],
            [
              "3-month vs index",
              "+15.3 pts"
            ],
            [
              "1-month vs index",
              "+14.9 pts"
            ],
            [
              "vs 20-day avg",
              "+0.8 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1240.7,
            "date": "2026-12-04",
            "researchPrice": 1240.7,
            "researchDate": "2026-12-04",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹201 cr (min ₹100 cr), price ₹1,240.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1204.7"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+101.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.45% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.45,
            "sma20": 1204.7,
            "sma50": 1087.22,
            "sma200": 916.93,
            "rs1m": 14.91,
            "rs3m": 15.29,
            "fromHigh52": -2.9,
            "fromLow52": 101.77,
            "avgValue20": 2008821613,
            "extAtr": 0.84
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
          "https://finance.yahoo.com/quote/PNB.NS/"
        ]
      ]
    },
    {
      "id": "2026-12-07-weekly",
      "horizon": "weekly",
      "date": "2026-12-07",
      "horizonDays": 7,
      "expires": "2026-12-14",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7297.07,
          "summary": "Risk-off: the S&P 500 closed at 7,297.07 on 2026-12-04, down 1.5% on the day after the November jobs report and below its 50-day average (7,561). One pick: Amgen, upgraded by Wells Fargo on 2 Dec. The Fed meets 8–9 Dec, and Broadcom and Adobe (9 Dec) and Costco (10 Dec) report inside the window; none of those binary reports is in this list."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25698.9,
          "summary": "Risk-on: the Nifty 50 closed at 25,698.90 on 2026-12-04, above its rising 50-day (23,914) and 200-day (24,004) averages. One pick: the RBI raised the repo rate 50 bps to 6.00% on 4 Dec and banks rallied; only one bank is included because a second would rely on the same catalyst (CRITERIA §6). No other screen stock had a fresh, dated catalyst."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "AMGN",
          "yahoo": "AMGN",
          "name": "Amgen",
          "sector": "Health Care / Biotechnology",
          "currency": "USD",
          "refPrice": 485.35,
          "refDate": "2026-12-04",
          "buyLow": 479.05,
          "buyHigh": 488.5,
          "target": 512.12,
          "stop": 468.03,
          "risk": "Medium",
          "thesis": "Wells Fargo upgraded Amgen to Overweight on 2 Dec with a $550 target, and the stock has held near its record high since in a falling market.",
          "reasons": [
            "Analyst upgrade (2 Dec): Wells Fargo moved Amgen to Overweight from Equal Weight and raised its target to $550 from $460, expecting about 8% yearly revenue growth through 2031 versus roughly 4.5% on the Street.",
            "The stock rose about 4% on the upgrade to a record high and closed at $485.35 on 4 Dec (+1.6% that day) even as the S&P 500 fell 1.5%, 0.7% below its 52-week high of $488.53.",
            "Up 16.5 pts vs the S&P 500 over 3 months, above a rising 50-day average ($445.05); low volatility for a biotech (ATR 2.6% of price)."
          ],
          "data": [
            [
              "Close (12/04)",
              "$485.35"
            ],
            [
              "3-month vs index",
              "+16.5 pts"
            ],
            [
              "Distance from 20-day avg",
              "+1.7 ATR"
            ],
            [
              "ATR",
              "2.6% of price"
            ]
          ],
          "watch": "The Fed decides on rates on 9 Dec, inside the window, and the US market is in risk-off mode; after a run to a record high, the stock may pause. No earnings inside the window (next report late January). Skip it if it opens outside $479.05–488.50.",
          "sources": [
            [
              "CNBC – Amgen stock upgraded by Wells Fargo, target raised to $550 (2 Dec 2026)",
              "https://www.cnbc.com/2026/12/02/amgen-wells-fargo-upgrade-price-target.html"
            ],
            [
              "Trading Economics – Amgen stock price hits all-time high (2 Dec 2026)",
              "https://tradingeconomics.com/amgn:us/news/523038"
            ],
            [
              "Yahoo Finance – Amgen (AMGN) quote",
              "https://finance.yahoo.com/quote/AMGN/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 485.35,
            "date": "2026-12-04",
            "researchPrice": 485.35,
            "researchDate": "2026-12-04",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,270M (min $50M), price $485.35"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $445.05, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +16.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+55.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.6% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.80 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.6,
            "sma20": 463.75,
            "sma50": 445.05,
            "sma200": 387.85,
            "rs1m": 6.53,
            "rs3m": 16.47,
            "fromHigh52": -0.65,
            "fromLow52": 55.37,
            "avgValue20": 1270092949,
            "extAtr": 1.71
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services / Banks",
          "currency": "INR",
          "refPrice": 149.1,
          "refDate": "2026-12-04",
          "buyLow": 146.85,
          "buyHigh": 150.2,
          "target": 158.6,
          "stop": 142.95,
          "risk": "Medium",
          "thesis": "Banks rallied after the RBI's 50 bp rate hike on 4 Dec on hopes of wider lending margins, and PNB, already one of the strongest banks over 3 months, was among the leaders.",
          "reasons": [
            "RBI policy (4 Dec): the repo rate rose 50 bps to 6.00% with a 'calibrated tightening' stance; Bank Nifty rose about 1% that day, while NBFCs, realty and autos fell.",
            "PNB rose 2.3% to ₹149.10 on 4 Dec, recovering its pre-policy dip, and had already raised its one-year MCLR by 10 bps to 9% from 1 Dec, so higher rates can feed into its loan book quickly.",
            "Up 22.6 pts vs the Nifty 50 over 3 months, above a rising 50-day average (₹128.63), and only 0.9 ATR above its 20-day average."
          ],
          "data": [
            [
              "Close (12/04)",
              "₹149.10"
            ],
            [
              "3-month vs index",
              "+22.6 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.9 ATR"
            ],
            [
              "ATR",
              "3.0% of price"
            ]
          ],
          "watch": "Higher rates can also raise deposit costs and slow loan growth, and state-run banks can swing on government or bond-market news. No results inside the window (Q3 in late January). Skip it if it opens outside ₹146.85–150.20.",
          "sources": [
            [
              "Business Today – RBI rate hike: 2 reasons why bank stocks jumped, why NBFC, realty, auto shares fell (4 Dec 2026)",
              "https://www.businesstoday.in/markets/stocks/story/rbi-rate-hike-2-reasons-why-bank-stocks-jumped-why-nbfc-realty-auto-shares-fell-571244-2026-12-04"
            ],
            [
              "Business Today – These bank, housing finance stocks gain despite RBI's 50 bps rate hike (4 Dec 2026)",
              "https://www.businesstoday.in/markets/stocks/story/these-bank-housing-finance-stocks-gain-despite-rbis-50-bps-rate-hike-heres-why-571261-2026-12-04"
            ],
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 149.1,
            "date": "2026-12-04",
            "researchPrice": 149.1,
            "researchDate": "2026-12-04",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹600 cr (min ₹100 cr), price ₹149.1"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg ₹128.63, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +22.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+51.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.99% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.81 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.99,
            "sma20": 144.94,
            "sma50": 128.63,
            "sma200": 116.14,
            "rs1m": 15.32,
            "rs3m": 22.57,
            "fromHigh52": -4.72,
            "fromLow52": 51.37,
            "avgValue20": 6003204968,
            "extAtr": 0.93
          }
        }
      ],
      "marketSources": [
        [
          "CNBC – Amgen stock upgraded by Wells Fargo, target raised to $550 (2 Dec 2026)",
          "https://www.cnbc.com/2026/12/02/amgen-wells-fargo-upgrade-price-target.html"
        ],
        [
          "Business Today – RBI rate hike: 2 reasons why bank stocks jumped, why NBFC, realty, auto shares fell (4 Dec 2026)",
          "https://www.businesstoday.in/markets/stocks/story/rbi-rate-hike-2-reasons-why-bank-stocks-jumped-why-nbfc-realty-auto-shares-fell-571244-2026-12-04"
        ],
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ]
      ]
    },
    {
      "id": "2026-12-04-daily",
      "horizon": "daily",
      "date": "2026-12-04",
      "horizonDays": 1,
      "expires": "2026-12-04",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7405.98,
          "summary": "Neutral: the S&P 500 closed at 7,405.98 on 2026-12-03 (+0.1%), above its 200-day average (7,365) but below its 50-day (7,569). This is a Plan B list: no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). The learned daily US target (1.12 ATR) is in force. The November jobs report comes out before today's open."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25648.5,
          "summary": "Risk-on: the Nifty 50 closed at 25,648.50 on 2026-12-03 (−0.1%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site. The RBI announces its policy decision at about 10 a.m. IST today (repo rate 5.50% after October's hike), which can move banks and financials sharply.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "TSN",
          "yahoo": "TSN",
          "name": "Tyson Foods",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 62.68,
          "refDate": "2026-12-03",
          "buyLow": 62.02,
          "buyHigh": 63.01,
          "target": 64.37,
          "stop": 61.28,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a food-producer leader resting just above its 20-day average.",
          "reasons": [
            "Up 25.5 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $62.68 on 2026-12-03, 0.4 ATR above its 20-day average ($62.09).",
            "Fell 0.3% on 3 Dec while the S&P 500 was flat at 7,405.98; staples have held up while the index stalled."
          ],
          "data": [
            [
              "Close (12/03)",
              "$62.68"
            ],
            [
              "3-month vs index",
              "+25.5 pts"
            ],
            [
              "20-day avg",
              "$62.09"
            ],
            [
              "03/12 move",
              "-0.3%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The November jobs report is due at 8:30 a.m. ET today, before the open, so expect a jumpy start.",
          "sources": [
            [
              "Yahoo Finance – Tyson Foods (TSN) quote",
              "https://finance.yahoo.com/quote/TSN/"
            ],
            [
              "Tyson Foods – Investor relations",
              "https://ir.tyson.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 62.68,
            "date": "2026-12-03",
            "researchPrice": 62.68,
            "researchDate": "2026-12-03",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $279M (min $50M), price $62.68"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $62.09"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +12.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+25.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.63% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.63,
            "sma20": 62.09,
            "sma50": 57.29,
            "sma200": 59.4,
            "rs1m": 12.19,
            "rs3m": 25.51,
            "fromHigh52": -9.79,
            "fromLow52": 25.46,
            "avgValue20": 279463775,
            "extAtr": 0.36
          }
        },
        {
          "market": "US",
          "symbol": "CCL",
          "yahoo": "CCL",
          "name": "Carnival Corporation",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 29.4,
          "refDate": "2026-12-03",
          "buyLow": 28.96,
          "buyHigh": 29.62,
          "target": 30.52,
          "stop": 28.47,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a cruise-line leader near its 20-day average after a strong 3 months.",
          "reasons": [
            "Up 29.6 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $29.40 on 2026-12-03, 0.4 ATR above its 20-day average ($28.99).",
            "Rose 0.7% on 3 Dec while the S&P 500 was flat at 7,405.98; cruise demand has been one of the market's strongest travel themes."
          ],
          "data": [
            [
              "Close (12/03)",
              "$29.40"
            ],
            [
              "3-month vs index",
              "+29.6 pts"
            ],
            [
              "20-day avg",
              "$28.99"
            ],
            [
              "03/12 move",
              "+0.7%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The November jobs report is due at 8:30 a.m. ET today, before the open, so expect a jumpy start. Carnival reports its quarter later in December.",
          "sources": [
            [
              "Yahoo Finance – Carnival Corporation (CCL) quote",
              "https://finance.yahoo.com/quote/CCL/"
            ],
            [
              "Carnival Corporation – Investor relations",
              "https://www.carnivalcorp.com/investors/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 29.4,
            "date": "2026-12-03",
            "researchPrice": 29.4,
            "researchDate": "2026-12-03",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $433M (min $50M), price $29.4"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $28.99"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+37.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.72% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.72,
            "sma20": 28.99,
            "sma50": 27.47,
            "sma200": 26.88,
            "rs1m": 2.83,
            "rs3m": 29.62,
            "fromHigh52": -13.61,
            "fromLow52": 37.06,
            "avgValue20": 433101525,
            "extAtr": 0.37
          }
        },
        {
          "market": "US",
          "symbol": "MAS",
          "yahoo": "MAS",
          "name": "Masco",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 87.01,
          "refDate": "2026-12-03",
          "buyLow": 86.09,
          "buyHigh": 87.47,
          "target": 89.37,
          "stop": 85.05,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a home-products leader sitting within 1 ATR of its 20-day average.",
          "reasons": [
            "Up 26.2 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $87.01 on 2026-12-03, 0.9 ATR above its 20-day average ($84.93).",
            "Rose 0.7% on 3 Dec while the S&P 500 was flat at 7,405.98; home-improvement names have led over 3 months."
          ],
          "data": [
            [
              "Close (12/03)",
              "$87.01"
            ],
            [
              "3-month vs index",
              "+26.2 pts"
            ],
            [
              "20-day avg",
              "$84.93"
            ],
            [
              "03/12 move",
              "+0.7%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. The November jobs report is due at 8:30 a.m. ET today, before the open, so expect a jumpy start.",
          "sources": [
            [
              "Yahoo Finance – Masco (MAS) quote",
              "https://finance.yahoo.com/quote/MAS/"
            ],
            [
              "Masco – Investor relations",
              "https://investor.masco.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 87.01,
            "date": "2026-12-03",
            "researchPrice": 87.01,
            "researchDate": "2026-12-03",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $166M (min $50M), price $87.01"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $84.93"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+49.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.64% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.64,
            "sma20": 84.93,
            "sma50": 77.82,
            "sma200": 72.44,
            "rs1m": 8.03,
            "rs3m": 26.24,
            "fromHigh52": -0.97,
            "fromLow52": 49.6,
            "avgValue20": 165667628,
            "extAtr": 0.9
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1248.0,
          "refDate": "2026-12-03",
          "buyLow": 1231.05,
          "buyHigh": 1256.45,
          "target": 1296.7,
          "stop": 1212.0,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 13 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,248.00 on 2026-12-03, above a rising 50-day average (₹1,082.31).",
            "Relative strength: +13.2 pts vs the Nifty 50 over 3 months and +20.0 pts over 1 month.",
            "Position: 1.3 ATR above its 20-day average (₹1,193.31), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/03)",
              "₹1,248.00"
            ],
            [
              "3-month vs index",
              "+13.2 pts"
            ],
            [
              "1-month vs index",
              "+20.0 pts"
            ],
            [
              "vs 20-day avg",
              "+1.3 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone. The RBI policy decision is due around 10 a.m. IST; consider waiting until after it.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1248.0,
            "date": "2026-12-03",
            "researchPrice": 1248.0,
            "researchDate": "2026-12-03",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹198 cr (min ₹100 cr), price ₹1,248.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1193.31"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +20.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+103.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.39% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.39,
            "sma20": 1193.31,
            "sma50": 1082.31,
            "sma200": 914.83,
            "rs1m": 19.99,
            "rs3m": 13.16,
            "fromHigh52": -2.33,
            "fromLow52": 102.96,
            "avgValue20": 1982639892,
            "extAtr": 1.29
          }
        },
        {
          "market": "IN",
          "symbol": "MEESHO",
          "yahoo": "MEESHO.NS",
          "name": "Meesho Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 264.8,
          "refDate": "2026-12-03",
          "buyLow": 260.6,
          "buyHigh": 266.9,
          "target": 276.85,
          "stop": 255.9,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 22 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹264.80 on 2026-12-03, above a rising 50-day average (₹236.38).",
            "Relative strength: +22.4 pts vs the Nifty 50 over 3 months and +9.8 pts over 1 month.",
            "Position: 1.3 ATR above its 20-day average (₹251.48), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/03)",
              "₹264.80"
            ],
            [
              "3-month vs index",
              "+22.4 pts"
            ],
            [
              "1-month vs index",
              "+9.8 pts"
            ],
            [
              "vs 20-day avg",
              "+1.3 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone. The RBI policy decision is due around 10 a.m. IST; consider waiting until after it.",
          "sources": [
            [
              "Yahoo Finance – Meesho Ltd. (MEESHO.NS) quote",
              "https://finance.yahoo.com/quote/MEESHO.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 264.8,
            "date": "2026-12-03",
            "researchPrice": 264.8,
            "researchDate": "2026-12-03",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹788 cr (min ₹100 cr), price ₹264.8"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹251.48"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+110.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.96% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.96,
            "sma20": 251.48,
            "sma50": 236.38,
            "sma200": 193.34,
            "rs1m": 9.75,
            "rs3m": 22.42,
            "fromHigh52": -3.89,
            "fromLow52": 110.9,
            "avgValue20": 7880439401,
            "extAtr": 1.27
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 145.7,
          "refDate": "2026-12-03",
          "buyLow": 143.95,
          "buyHigh": 146.55,
          "target": 150.7,
          "stop": 142.0,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 21 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹145.70 on 2026-12-03, above a rising 50-day average (₹128.00).",
            "Relative strength: +21.0 pts vs the Nifty 50 over 3 months and +9.0 pts over 1 month.",
            "Position: 0.5 ATR above its 20-day average (₹143.61), not stretched."
          ],
          "data": [
            [
              "Close (12/03)",
              "₹145.70"
            ],
            [
              "3-month vs index",
              "+21.0 pts"
            ],
            [
              "1-month vs index",
              "+9.0 pts"
            ],
            [
              "vs 20-day avg",
              "+0.5 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone. The RBI policy decision is due around 10 a.m. IST; consider waiting until after it.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 145.7,
            "date": "2026-12-03",
            "researchPrice": 145.7,
            "researchDate": "2026-12-03",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹585 cr (min ₹100 cr), price ₹145.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹143.61"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+47.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.97% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.68 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.97,
            "sma20": 143.61,
            "sma50": 128.0,
            "sma200": 116.01,
            "rs1m": 8.98,
            "rs3m": 21.04,
            "fromHigh52": -6.9,
            "fromLow52": 47.92,
            "avgValue20": 5847928969,
            "extAtr": 0.48
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
          "https://finance.yahoo.com/quote/PNB.NS/"
        ]
      ]
    },
    {
      "id": "2026-12-03-daily",
      "horizon": "daily",
      "date": "2026-12-03",
      "horizonDays": 1,
      "expires": "2026-12-03",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7401.26,
          "summary": "Neutral: the S&P 500 closed at 7,401.26 on 2026-12-02 (flat), above its 200-day average (7,362) but below its 50-day (7,575). This is a Plan B list: no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). The learned daily US target (1.12 ATR) is in force. November jobs data is due Friday."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25670.0,
          "summary": "Risk-on: the Nifty 50 closed at 25,670.00 on 2026-12-02 (−0.9%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "PTC",
          "yahoo": "PTC",
          "name": "PTC Inc.",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 196.88,
          "refDate": "2026-12-02",
          "buyLow": 196.36,
          "buyHigh": 197.14,
          "target": 199.7,
          "stop": 194.78,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a design-software leader holding close to its 20-day average.",
          "reasons": [
            "Up 35.5 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $196.88 on 2026-12-02, 0.7 ATR above its 20-day average ($195.94).",
            "Rose 0.3% on 2 Dec while the S&P 500 was flat at 7,401.26; it has been one of the strongest software names over 3 months."
          ],
          "data": [
            [
              "Close (12/02)",
              "$196.88"
            ],
            [
              "3-month vs index",
              "+35.5 pts"
            ],
            [
              "20-day avg",
              "$195.94"
            ],
            [
              "02/12 move",
              "+0.3%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – PTC Inc. (PTC) quote",
              "https://finance.yahoo.com/quote/PTC/"
            ],
            [
              "PTC – Investor relations",
              "https://investor.ptc.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 196.88,
            "date": "2026-12-02",
            "researchPrice": 196.88,
            "researchDate": "2026-12-02",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $323M (min $50M), price $196.88"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $195.94"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+81.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 0.67% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 0.67,
            "sma20": 195.94,
            "sma50": 186.18,
            "sma200": 151.17,
            "rs1m": 3.18,
            "rs3m": 35.48,
            "fromHigh52": -0.1,
            "fromLow52": 81.46,
            "avgValue20": 323010348,
            "extAtr": 0.72
          }
        },
        {
          "market": "US",
          "symbol": "EW",
          "yahoo": "EW",
          "name": "Edwards Lifesciences",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 104.91,
          "refDate": "2026-12-02",
          "buyLow": 103.85,
          "buyHigh": 105.44,
          "target": 107.64,
          "stop": 102.65,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a heart-valve leader sitting right on its 20-day average.",
          "reasons": [
            "Up 19.0 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $104.91 on 2026-12-02, 0.1 ATR above its 20-day average ($104.54).",
            "Rose 0.8% on 2 Dec while the S&P 500 was flat at 7,401.26; health care has led the market since mid-October."
          ],
          "data": [
            [
              "Close (12/02)",
              "$104.91"
            ],
            [
              "3-month vs index",
              "+19.0 pts"
            ],
            [
              "20-day avg",
              "$104.54"
            ],
            [
              "02/12 move",
              "+0.8%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Edwards Lifesciences (EW) quote",
              "https://finance.yahoo.com/quote/EW/"
            ],
            [
              "Edwards Lifesciences – Investor relations",
              "https://ir.edwards.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 104.91,
            "date": "2026-12-02",
            "researchPrice": 104.91,
            "researchDate": "2026-12-02",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $471M (min $50M), price $104.91"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $104.54"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+40.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.53% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.53,
            "sma20": 104.54,
            "sma50": 94.68,
            "sma200": 87.91,
            "rs1m": 14.35,
            "rs3m": 18.97,
            "fromHigh52": -2.86,
            "fromLow52": 40.52,
            "avgValue20": 470569678,
            "extAtr": 0.14
          }
        },
        {
          "market": "US",
          "symbol": "BBY",
          "yahoo": "BBY",
          "name": "Best Buy",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 103.82,
          "refDate": "2026-12-02",
          "buyLow": 102.35,
          "buyHigh": 104.55,
          "target": 107.59,
          "stop": 100.7,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): an electronics retailer near its 20-day average after reporting its quarter in late November.",
          "reasons": [
            "Up 22.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $103.82 on 2026-12-02, 0.6 ATR above its 20-day average ($101.81).",
            "Rose 0.2% on 2 Dec while the S&P 500 was flat at 7,401.26; the holiday shopping season is under way."
          ],
          "data": [
            [
              "Close (12/02)",
              "$103.82"
            ],
            [
              "3-month vs index",
              "+22.8 pts"
            ],
            [
              "20-day avg",
              "$101.81"
            ],
            [
              "02/12 move",
              "+0.2%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Best Buy (BBY) quote",
              "https://finance.yahoo.com/quote/BBY/"
            ],
            [
              "Best Buy – Investor relations",
              "https://investors.bestbuy.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 103.82,
            "date": "2026-12-02",
            "researchPrice": 103.82,
            "researchDate": "2026-12-02",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $333M (min $50M), price $103.82"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $101.81"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+88.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.54% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.51 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.54,
            "sma20": 101.81,
            "sma50": 95.85,
            "sma200": 79.03,
            "rs1m": 9.85,
            "rs3m": 22.79,
            "fromHigh52": -2.82,
            "fromLow52": 88.42,
            "avgValue20": 332596028,
            "extAtr": 0.55
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 149.83,
          "refDate": "2026-12-02",
          "buyLow": 148.1,
          "buyHigh": 150.7,
          "target": 154.8,
          "stop": 146.15,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 24 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹149.83 on 2026-12-02, above a rising 50-day average (₹127.44).",
            "Relative strength: +23.7 pts vs the Nifty 50 over 3 months and +10.6 pts over 1 month.",
            "Position: 1.7 ATR above its 20-day average (₹142.37), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/02)",
              "₹149.83"
            ],
            [
              "3-month vs index",
              "+23.7 pts"
            ],
            [
              "1-month vs index",
              "+10.6 pts"
            ],
            [
              "vs 20-day avg",
              "+1.7 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 149.83,
            "date": "2026-12-02",
            "researchPrice": 149.83,
            "researchDate": "2026-12-02",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹582 cr (min ₹100 cr), price ₹149.83"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹142.37"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+52.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.87% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.66 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.87,
            "sma20": 142.37,
            "sma50": 127.44,
            "sma200": 115.9,
            "rs1m": 10.61,
            "rs3m": 23.66,
            "fromHigh52": -4.26,
            "fromLow52": 52.11,
            "avgValue20": 5815778454,
            "extAtr": 1.73
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1218.8,
          "refDate": "2026-12-02",
          "buyLow": 1201.65,
          "buyHigh": 1227.35,
          "target": 1268.1,
          "stop": 1182.35,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 11 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,218.80 on 2026-12-02, above a rising 50-day average (₹1,077.55).",
            "Relative strength: +11.2 pts vs the Nifty 50 over 3 months and +18.0 pts over 1 month.",
            "Position: 0.9 ATR above its 20-day average (₹1,181.41), not stretched."
          ],
          "data": [
            [
              "Close (12/02)",
              "₹1,218.80"
            ],
            [
              "3-month vs index",
              "+11.2 pts"
            ],
            [
              "1-month vs index",
              "+18.0 pts"
            ],
            [
              "vs 20-day avg",
              "+0.9 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1218.8,
            "date": "2026-12-02",
            "researchPrice": 1218.8,
            "researchDate": "2026-12-02",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹203 cr (min ₹100 cr), price ₹1,218.8"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1181.41"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +18.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+98.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.52% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.52,
            "sma20": 1181.41,
            "sma50": 1077.55,
            "sma200": 912.58,
            "rs1m": 18.04,
            "rs3m": 11.2,
            "fromHigh52": -4.62,
            "fromLow52": 98.21,
            "avgValue20": 2031495120,
            "extAtr": 0.87
          }
        },
        {
          "market": "IN",
          "symbol": "INDHOTEL",
          "yahoo": "INDHOTEL.NS",
          "name": "Indian Hotels Co. Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 921.0,
          "refDate": "2026-12-02",
          "buyLow": 912.35,
          "buyHigh": 925.35,
          "target": 945.85,
          "stop": 902.6,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 24 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹921.00 on 2026-12-02, above a rising 50-day average (₹805.56).",
            "Relative strength: +24.2 pts vs the Nifty 50 over 3 months and +2.1 pts over 1 month.",
            "Position: 1.5 ATR above its 20-day average (₹888.19), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/02)",
              "₹921.00"
            ],
            [
              "3-month vs index",
              "+24.2 pts"
            ],
            [
              "1-month vs index",
              "+2.1 pts"
            ],
            [
              "vs 20-day avg",
              "+1.5 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Indian Hotels Co. Ltd. (INDHOTEL.NS) quote",
              "https://finance.yahoo.com/quote/INDHOTEL.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 921.0,
            "date": "2026-12-02",
            "researchPrice": 921.0,
            "researchDate": "2026-12-02",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹403 cr (min ₹100 cr), price ₹921.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹888.19"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+63.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.35% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.66 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.35,
            "sma20": 888.19,
            "sma50": 805.56,
            "sma200": 713.53,
            "rs1m": 2.12,
            "rs3m": 24.2,
            "fromHigh52": -0.51,
            "fromLow52": 63.01,
            "avgValue20": 4027062766,
            "extAtr": 1.52
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
          "https://finance.yahoo.com/quote/PNB.NS/"
        ]
      ]
    },
    {
      "id": "2026-12-02-daily",
      "horizon": "daily",
      "date": "2026-12-02",
      "horizonDays": 1,
      "expires": "2026-12-02",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7404.2,
          "summary": "Neutral: the S&P 500 closed at 7,404.20 on 2026-12-01 (+0.8%), back above its 200-day average but still below its 50-day. This is a Plan B list: no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). The learned daily US target (1.12 ATR) is in force. November jobs data is due Friday."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25893.25,
          "summary": "Risk-on: the Nifty 50 closed at 25,893.25 on 2026-12-01 (−1.0%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "CLX",
          "yahoo": "CLX",
          "name": "Clorox",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 108.91,
          "refDate": "2026-12-01",
          "buyLow": 107.59,
          "buyHigh": 109.57,
          "target": 112.28,
          "stop": 106.11,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a defensive consumer-staples leader resting just above its 20-day average.",
          "reasons": [
            "Up 17.7 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $108.91 on 2026-12-01, 0.9 ATR above its 20-day average ($105.89).",
            "Fell 2.5% on 1 Dec while the S&P 500 gained 0.8% to 7,404.20, pulling back to its 20-day average; staples leadership has held up through November's sell-off."
          ],
          "data": [
            [
              "Close (12/01)",
              "$108.91"
            ],
            [
              "3-month vs index",
              "+17.7 pts"
            ],
            [
              "20-day avg",
              "$105.89"
            ],
            [
              "01/12 move",
              "-2.5%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Clorox (CLX) quote",
              "https://finance.yahoo.com/quote/CLX/"
            ],
            [
              "Clorox – Investor relations",
              "https://investors.thecloroxcompany.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 108.91,
            "date": "2026-12-01",
            "researchPrice": 108.91,
            "researchDate": "2026-12-01",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $365M (min $50M), price $108.91"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $105.89"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +26.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+37.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.02% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.02,
            "sma20": 105.89,
            "sma50": 93.24,
            "sma200": 98.68,
            "rs1m": 26.08,
            "rs3m": 17.66,
            "fromHigh52": -15.51,
            "fromLow52": 37.65,
            "avgValue20": 365159007,
            "extAtr": 0.92
          }
        },
        {
          "market": "US",
          "symbol": "MAR",
          "yahoo": "MAR",
          "name": "Marriott International",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 427.64,
          "refDate": "2026-12-01",
          "buyLow": 423.96,
          "buyHigh": 429.48,
          "target": 437.06,
          "stop": 419.83,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a hotel leader near its 20-day average after a 3-month run.",
          "reasons": [
            "Up 30.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $427.64 on 2026-12-01, 0.8 ATR above its 20-day average ($420.48).",
            "Rose 1.6% on 1 Dec as the S&P 500 gained 0.8% to 7,404.20; holiday travel demand is a seasonal tailwind."
          ],
          "data": [
            [
              "Close (12/01)",
              "$427.64"
            ],
            [
              "3-month vs index",
              "+30.8 pts"
            ],
            [
              "20-day avg",
              "$420.48"
            ],
            [
              "01/12 move",
              "+1.6%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Marriott International (MAR) quote",
              "https://finance.yahoo.com/quote/MAR/"
            ],
            [
              "Marriott International – Investor relations",
              "https://marriott.gcs-web.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 427.64,
            "date": "2026-12-01",
            "researchPrice": 427.64,
            "researchDate": "2026-12-01",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $664M (min $50M), price $427.64"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $420.48"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+51.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.15% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.15,
            "sma20": 420.48,
            "sma50": 393.27,
            "sma200": 365.73,
            "rs1m": 9.42,
            "rs3m": 30.81,
            "fromHigh52": -1.31,
            "fromLow52": 51.63,
            "avgValue20": 664135009,
            "extAtr": 0.78
          }
        },
        {
          "market": "US",
          "symbol": "LUV",
          "yahoo": "LUV",
          "name": "Southwest Airlines",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 46.27,
          "refDate": "2026-12-01",
          "buyLow": 45.62,
          "buyHigh": 46.6,
          "target": 47.94,
          "stop": 44.89,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): an airline leader sitting close to its 20-day average.",
          "reasons": [
            "Up 25.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $46.27 on 2026-12-01, 0.3 ATR above its 20-day average ($45.70).",
            "Fell 0.5% on 1 Dec while the S&P 500 gained 0.8% to 7,404.20; the holiday travel season is under way."
          ],
          "data": [
            [
              "Close (12/01)",
              "$46.27"
            ],
            [
              "3-month vs index",
              "+25.8 pts"
            ],
            [
              "20-day avg",
              "$45.70"
            ],
            [
              "01/12 move",
              "-0.5%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Southwest Airlines (LUV) quote",
              "https://finance.yahoo.com/quote/LUV/"
            ],
            [
              "Southwest Airlines – Investor relations",
              "https://www.southwestairlinesinvestorrelations.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 46.27,
            "date": "2026-12-01",
            "researchPrice": 46.27,
            "researchDate": "2026-12-01",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $225M (min $50M), price $46.27"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $45.7"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+35.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.52% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.52,
            "sma20": 45.7,
            "sma50": 43.27,
            "sma200": 43.26,
            "rs1m": 11.37,
            "rs3m": 25.78,
            "fromHigh52": -16.04,
            "fromLow52": 34.98,
            "avgValue20": 225086696,
            "extAtr": 0.35
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 150.14,
          "refDate": "2026-12-01",
          "buyLow": 148.4,
          "buyHigh": 151.0,
          "target": 155.15,
          "stop": 146.45,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 23 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹150.14 on 2026-12-01, above a rising 50-day average (₹126.77).",
            "Relative strength: +22.6 pts vs the Nifty 50 over 3 months and +8.3 pts over 1 month.",
            "Position: 2.1 ATR above its 20-day average (₹141.03), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/01)",
              "₹150.14"
            ],
            [
              "3-month vs index",
              "+22.6 pts"
            ],
            [
              "1-month vs index",
              "+8.3 pts"
            ],
            [
              "vs 20-day avg",
              "+2.1 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 150.14,
            "date": "2026-12-01",
            "researchPrice": 150.14,
            "researchDate": "2026-12-01",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹571 cr (min ₹100 cr), price ₹150.14"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹141.03"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+52.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.91% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.68 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.91,
            "sma20": 141.03,
            "sma50": 126.77,
            "sma200": 115.77,
            "rs1m": 8.29,
            "rs3m": 22.62,
            "fromHigh52": -4.06,
            "fromLow52": 52.43,
            "avgValue20": 5710689773,
            "extAtr": 2.08
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1224.9,
          "refDate": "2026-12-01",
          "buyLow": 1207.15,
          "buyHigh": 1233.8,
          "target": 1275.95,
          "stop": 1187.15,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 11 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,224.90 on 2026-12-01, above a rising 50-day average (₹1,072.95).",
            "Relative strength: +10.5 pts vs the Nifty 50 over 3 months and +11.3 pts over 1 month.",
            "Position: 1.3 ATR above its 20-day average (₹1,168.69), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/01)",
              "₹1,224.90"
            ],
            [
              "3-month vs index",
              "+10.5 pts"
            ],
            [
              "1-month vs index",
              "+11.3 pts"
            ],
            [
              "vs 20-day avg",
              "+1.3 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1224.9,
            "date": "2026-12-01",
            "researchPrice": 1224.9,
            "researchDate": "2026-12-01",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹204 cr (min ₹100 cr), price ₹1,224.9"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1168.69"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+99.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.63% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.66 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.63,
            "sma20": 1168.69,
            "sma50": 1072.95,
            "sma200": 910.39,
            "rs1m": 11.33,
            "rs3m": 10.51,
            "fromHigh52": -4.14,
            "fromLow52": 99.2,
            "avgValue20": 2043350316,
            "extAtr": 1.27
          }
        },
        {
          "market": "IN",
          "symbol": "MEESHO",
          "yahoo": "MEESHO.NS",
          "name": "Meesho Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 263.6,
          "refDate": "2026-12-01",
          "buyLow": 259.65,
          "buyHigh": 265.6,
          "target": 275.0,
          "stop": 255.15,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 19 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹263.60 on 2026-12-01, above a rising 50-day average (₹234.34).",
            "Relative strength: +19.5 pts vs the Nifty 50 over 3 months and +4.4 pts over 1 month.",
            "Position: 1.6 ATR above its 20-day average (₹247.56), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/01)",
              "₹263.60"
            ],
            [
              "3-month vs index",
              "+19.5 pts"
            ],
            [
              "1-month vs index",
              "+4.4 pts"
            ],
            [
              "vs 20-day avg",
              "+1.6 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Meesho Ltd. (MEESHO.NS) quote",
              "https://finance.yahoo.com/quote/MEESHO.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 263.6,
            "date": "2026-12-01",
            "researchPrice": 263.6,
            "researchDate": "2026-12-01",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹751 cr (min ₹100 cr), price ₹263.6"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹247.56"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+109.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.77% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.66 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.77,
            "sma20": 247.56,
            "sma50": 234.34,
            "sma200": 192.28,
            "rs1m": 4.38,
            "rs3m": 19.47,
            "fromHigh52": -4.33,
            "fromLow52": 109.94,
            "avgValue20": 7507291045,
            "extAtr": 1.61
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
          "https://finance.yahoo.com/quote/PNB.NS/"
        ]
      ]
    },
    {
      "id": "2026-12-01-daily",
      "horizon": "daily",
      "date": "2026-12-01",
      "horizonDays": 1,
      "expires": "2026-12-01",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7344.73,
          "summary": "Risk-off: the S&P 500 closed at 7,344.73 on 2026-11-30 (+0.65% on the last day of November, which still ended down about 3%), below its 50-day average. This is a Plan B list: no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis), max 3 in risk-off. The learned daily US target (1.12 ATR) is in force. November jobs data is due Friday."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 26150.55,
          "summary": "Risk-on: the Nifty 50 closed at 26,150.55 on 2026-11-30, above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "IDXX",
          "yahoo": "IDXX",
          "name": "Idexx Laboratories",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 709.23,
          "refDate": "2026-11-30",
          "buyLow": 700.3,
          "buyHigh": 713.7,
          "target": 732.11,
          "stop": 690.25,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a pet-diagnostics leader holding its post-earnings gains, resting near its 20-day average.",
          "reasons": [
            "Up 31.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $709.23 on 2026-11-30, 0.7 ATR above its 20-day average ($694.47).",
            "Background: jumped about 22% on 2 Nov after beating Q3 estimates and raising its 2026 outlook for the third time."
          ],
          "data": [
            [
              "Close (11/30)",
              "$709.23"
            ],
            [
              "3-month vs index",
              "+31.8 pts"
            ],
            [
              "20-day avg",
              "$694.47"
            ],
            [
              "30/11 move",
              "-1.4%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Idexx Laboratories (IDXX) quote",
              "https://finance.yahoo.com/quote/IDXX/"
            ],
            [
              "IDEXX Laboratories – Third quarter 2026 results (investor relations)",
              "https://ir.idexx.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 709.23,
            "date": "2026-11-30",
            "researchPrice": 709.23,
            "researchDate": "2026-11-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $484M (min $50M), price $709.23"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $694.47"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +28.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+41.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.15% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.15,
            "sma20": 694.47,
            "sma50": 599.57,
            "sma200": 575.18,
            "rs1m": 28.01,
            "rs3m": 31.84,
            "fromHigh52": -6.34,
            "fromLow52": 41.67,
            "avgValue20": 484018999,
            "extAtr": 0.66
          }
        },
        {
          "market": "US",
          "symbol": "REGN",
          "yahoo": "REGN",
          "name": "Regeneron Pharmaceuticals",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 969.6,
          "refDate": "2026-11-30",
          "buyLow": 957.52,
          "buyHigh": 975.64,
          "target": 1000.55,
          "stop": 943.93,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a biotech leader after a strong Q3, pulling back toward its 20-day average.",
          "reasons": [
            "Up 25.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $969.60 on 2026-11-30, 0.7 ATR above its 20-day average ($947.36).",
            "Background: Q3 2026 revenue rose 36% to $5.1B (reported 30 Oct); EU approved Libtayo extended dosing on 17 Nov."
          ],
          "data": [
            [
              "Close (11/30)",
              "$969.60"
            ],
            [
              "3-month vs index",
              "+25.8 pts"
            ],
            [
              "20-day avg",
              "$947.36"
            ],
            [
              "30/11 move",
              "-2.3%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Regeneron (REGN) quote",
              "https://finance.yahoo.com/quote/REGN/"
            ],
            [
              "Regeneron – Libtayo approved in the EU for extended dosing (17 Nov 2026)",
              "https://investor.regeneron.com/news-releases/news-release-details/libtayor-cemiplimab-approved-european-union-eu-extended-dosing"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 969.6,
            "date": "2026-11-30",
            "researchPrice": 969.6,
            "researchDate": "2026-11-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $945M (min $50M), price $969.6"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $947.36"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +23.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+63.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.11% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.11,
            "sma20": 947.36,
            "sma50": 848.88,
            "sma200": 756.36,
            "rs1m": 23.29,
            "rs3m": 25.78,
            "fromHigh52": -2.99,
            "fromLow52": 63.92,
            "avgValue20": 945258786,
            "extAtr": 0.74
          }
        },
        {
          "market": "US",
          "symbol": "VLTO",
          "yahoo": "VLTO",
          "name": "Veralto",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 119.09,
          "refDate": "2026-11-30",
          "buyLow": 118.13,
          "buyHigh": 119.57,
          "target": 121.54,
          "stop": 117.05,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a water-quality leader near its 52-week high, sitting just above its 20-day average.",
          "reasons": [
            "Up 25.3 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $119.09 on 2026-11-30, 0.5 ATR above its 20-day average ($117.94).",
            "Background: beat Q3 estimates on 29 Oct (adjusted EPS $1.18 vs $1.09) and raised full-year EPS guidance to $4.49–$4.52."
          ],
          "data": [
            [
              "Close (11/30)",
              "$119.09"
            ],
            [
              "3-month vs index",
              "+25.3 pts"
            ],
            [
              "20-day avg",
              "$117.94"
            ],
            [
              "30/11 move",
              "-0.8%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Veralto (VLTO) quote",
              "https://finance.yahoo.com/quote/VLTO/"
            ],
            [
              "Veralto – Reports third quarter 2026 results (29 Oct 2026)",
              "https://www.placera.se/pressmeddelanden/veralto-veralto-reports-third-quarter-2026-results-20261029"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 119.09,
            "date": "2026-11-30",
            "researchPrice": 119.09,
            "researchDate": "2026-11-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $267M (min $50M), price $119.09"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $117.94"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +19.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+48.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.01% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.49 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.01,
            "sma20": 117.94,
            "sma50": 106.69,
            "sma200": 95.0,
            "rs1m": 19.31,
            "rs3m": 25.26,
            "fromHigh52": -1.61,
            "fromLow52": 48.81,
            "avgValue20": 267192584,
            "extAtr": 0.48
          }
        },
        {
          "market": "IN",
          "symbol": "LAURUSLABS",
          "yahoo": "LAURUSLABS.NS",
          "name": "Laurus Labs Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 2573.7,
          "refDate": "2026-11-30",
          "buyLow": 2541.9,
          "buyHigh": 2589.6,
          "target": 2665.15,
          "stop": 2506.1,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 28 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹2,573.70 on 2026-11-30, above a rising 50-day average (₹2,171.49).",
            "Relative strength: +28.4 pts vs the Nifty 50 over 3 months and +2.8 pts over 1 month.",
            "Position: 2.4 ATR above its 20-day average (₹2,384.41), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/30)",
              "₹2,573.70"
            ],
            [
              "3-month vs index",
              "+28.4 pts"
            ],
            [
              "1-month vs index",
              "+2.8 pts"
            ],
            [
              "vs 20-day avg",
              "+2.4 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Laurus Labs Ltd. (LAURUSLABS.NS) quote",
              "https://finance.yahoo.com/quote/LAURUSLABS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 2573.7,
            "date": "2026-11-30",
            "researchPrice": 2573.7,
            "researchDate": "2026-11-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹744 cr (min ₹100 cr), price ₹2,573.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2384.41"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+180.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.09% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.09,
            "sma20": 2384.41,
            "sma50": 2171.49,
            "sma200": 1578.71,
            "rs1m": 2.75,
            "rs3m": 28.36,
            "fromHigh52": 0.0,
            "fromLow52": 180.37,
            "avgValue20": 7444116487,
            "extAtr": 2.38
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 149.5,
          "refDate": "2026-11-30",
          "buyLow": 147.75,
          "buyHigh": 150.4,
          "target": 154.55,
          "stop": 145.75,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 20 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹149.50 on 2026-11-30, above a rising 50-day average (₹126.10).",
            "Relative strength: +20.1 pts vs the Nifty 50 over 3 months and +9.1 pts over 1 month.",
            "Position: 2.2 ATR above its 20-day average (₹139.67), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/30)",
              "₹149.50"
            ],
            [
              "3-month vs index",
              "+20.1 pts"
            ],
            [
              "1-month vs index",
              "+9.1 pts"
            ],
            [
              "vs 20-day avg",
              "+2.2 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 149.5,
            "date": "2026-11-30",
            "researchPrice": 149.5,
            "researchDate": "2026-11-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹558 cr (min ₹100 cr), price ₹149.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹139.67"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+51.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.95% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.65 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.95,
            "sma20": 139.67,
            "sma50": 126.1,
            "sma200": 115.64,
            "rs1m": 9.05,
            "rs3m": 20.08,
            "fromHigh52": -4.47,
            "fromLow52": 51.78,
            "avgValue20": 5581632114,
            "extAtr": 2.23
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1219.2,
          "refDate": "2026-11-30",
          "buyLow": 1201.35,
          "buyHigh": 1228.1,
          "target": 1270.45,
          "stop": 1181.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 9 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,219.20 on 2026-11-30, above a rising 50-day average (₹1,067.98).",
            "Relative strength: +9.2 pts vs the Nifty 50 over 3 months and +10.7 pts over 1 month.",
            "Position: 1.4 ATR above its 20-day average (₹1,154.55), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/30)",
              "₹1,219.20"
            ],
            [
              "3-month vs index",
              "+9.2 pts"
            ],
            [
              "1-month vs index",
              "+10.7 pts"
            ],
            [
              "vs 20-day avg",
              "+1.4 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1219.2,
            "date": "2026-11-30",
            "researchPrice": 1219.2,
            "researchDate": "2026-11-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹209 cr (min ₹100 cr), price ₹1,219.2"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1154.55"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+98.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.66% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.66,
            "sma20": 1154.55,
            "sma50": 1067.98,
            "sma200": 908.12,
            "rs1m": 10.74,
            "rs3m": 9.2,
            "fromHigh52": -4.59,
            "fromLow52": 98.28,
            "avgValue20": 2090609974,
            "extAtr": 1.45
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Yahoo Finance – Laurus Labs (LAURUSLABS.NS) quote",
          "https://finance.yahoo.com/quote/LAURUSLABS.NS/"
        ]
      ]
    },
    {
      "id": "2026-11-30-daily",
      "horizon": "daily",
      "date": "2026-11-30",
      "horizonDays": 1,
      "expires": "2026-11-30",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7297.49,
          "summary": "Risk-off: the S&P 500 closed at 7,297.49 on 2026-11-27 (+1.6% in the Black Friday half-session), still below its 50-day average (7,596) and in a technical correction. This is a Plan B list: no screen stock had a fresh catalyst for today, so these are leaders resting on their 20-day averages ('setup' basis), max 3 in risk-off. The learned daily US target (1.12 ATR) is in force."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25607.2,
          "summary": "Risk-on: the Nifty 50 closed at 25,607.20 on 2026-11-27, above its rising 50-day (23,660) and 200-day (24,003) averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and only 1 met the Plan B setup limits (at least 3 are needed), so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site. Q2 GDP data is due today.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "HLT",
          "yahoo": "HLT",
          "name": "Hilton Worldwide",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 369.94,
          "refDate": "2026-11-27",
          "buyLow": 366.59,
          "buyHigh": 371.62,
          "target": 378.53,
          "stop": 362.82,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a hotel leader sitting right on its 20-day average.",
          "reasons": [
            "Up 20.3 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $369.94 on 2026-11-27, 0.1 ATR above its 20-day average ($368.96).",
            "Rose 1.0% on 27 Nov as the S&P 500 gained 1.6% in the Black Friday half-session; holiday travel demand is a seasonal tailwind."
          ],
          "data": [
            [
              "Close (11/27)",
              "$369.94"
            ],
            [
              "3-month vs index",
              "+20.3 pts"
            ],
            [
              "20-day avg",
              "$368.96"
            ],
            [
              "27/11 move",
              "+1.0%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Today is the last trading day of November; month-end flows can add volatility.",
          "sources": [
            [
              "Yahoo Finance – Dow, S&P 500, Nasdaq end holiday week with gains as AI stocks rebound (27 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-firday-november-27-dow-sp-500-nasdaq-black-friday-holiday-091152065.html"
            ],
            [
              "Yahoo Finance – Stock Market Today, Nov. 27: S&P 500 posts best week in 19 months",
              "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-nov-27-215016732.html"
            ],
            [
              "Yahoo Finance – The S&P 500 needs a huge Monday to avoid its worst November since 2008",
              "https://finance.yahoo.com/markets/stocks/articles/one-day-left-p-500-123839098.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 369.94,
            "date": "2026-11-27",
            "researchPrice": 369.94,
            "researchDate": "2026-11-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $644M (min $50M), price $369.94"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $368.96"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+38.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.26% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.26,
            "sma20": 368.96,
            "sma50": 345.82,
            "sma200": 327.11,
            "rs1m": 11.58,
            "rs3m": 20.31,
            "fromHigh52": -2.99,
            "fromLow52": 38.46,
            "avgValue20": 644218409,
            "extAtr": 0.12
          }
        },
        {
          "market": "US",
          "symbol": "ABBV",
          "yahoo": "ABBV",
          "name": "AbbVie",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 291.88,
          "refDate": "2026-11-27",
          "buyLow": 289.04,
          "buyHigh": 293.3,
          "target": 299.17,
          "stop": 285.84,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a large pharma leader resting on its 20-day average.",
          "reasons": [
            "Up 19.6 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $291.88 on 2026-11-27, 0.0 ATR above its 20-day average ($291.70).",
            "A defensive drug maker that held its 20-day average through the late-November swings (-0.9% on 27 Nov)."
          ],
          "data": [
            [
              "Close (11/27)",
              "$291.88"
            ],
            [
              "3-month vs index",
              "+19.6 pts"
            ],
            [
              "20-day avg",
              "$291.70"
            ],
            [
              "27/11 move",
              "-0.9%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Today is the last trading day of November; month-end flows can add volatility.",
          "sources": [
            [
              "Yahoo Finance – Dow, S&P 500, Nasdaq end holiday week with gains as AI stocks rebound (27 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-firday-november-27-dow-sp-500-nasdaq-black-friday-holiday-091152065.html"
            ],
            [
              "Yahoo Finance – Stock Market Today, Nov. 27: S&P 500 posts best week in 19 months",
              "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-nov-27-215016732.html"
            ],
            [
              "Yahoo Finance – The S&P 500 needs a huge Monday to avoid its worst November since 2008",
              "https://finance.yahoo.com/markets/stocks/articles/one-day-left-p-500-123839098.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 291.88,
            "date": "2026-11-27",
            "researchPrice": 291.88,
            "researchDate": "2026-11-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,666M (min $50M), price $291.88"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $291.7"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+53.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.44% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.44,
            "sma20": 291.7,
            "sma50": 281.48,
            "sma200": 243.88,
            "rs1m": 7.83,
            "rs3m": 19.62,
            "fromHigh52": -3.66,
            "fromLow52": 53.02,
            "avgValue20": 1666377191,
            "extAtr": 0.03
          }
        },
        {
          "market": "US",
          "symbol": "MO",
          "yahoo": "MO",
          "name": "Altria",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 76.89,
          "refDate": "2026-11-27",
          "buyLow": 76.18,
          "buyHigh": 77.24,
          "target": 78.7,
          "stop": 75.39,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a low-volatility consumer-staples leader just above its 20-day average.",
          "reasons": [
            "Up 17.4 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $76.89 on 2026-11-27, 0.1 ATR above its 20-day average ($76.70).",
            "Rose 0.8% on 27 Nov; a steady, high-dividend name that suits a risk-off market."
          ],
          "data": [
            [
              "Close (11/27)",
              "$76.89"
            ],
            [
              "3-month vs index",
              "+17.4 pts"
            ],
            [
              "20-day avg",
              "$76.70"
            ],
            [
              "27/11 move",
              "+0.8%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Today is the last trading day of November; month-end flows can add volatility.",
          "sources": [
            [
              "Yahoo Finance – Dow, S&P 500, Nasdaq end holiday week with gains as AI stocks rebound (27 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-firday-november-27-dow-sp-500-nasdaq-black-friday-holiday-091152065.html"
            ],
            [
              "Yahoo Finance – Stock Market Today, Nov. 27: S&P 500 posts best week in 19 months",
              "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-nov-27-215016732.html"
            ],
            [
              "Yahoo Finance – The S&P 500 needs a huge Monday to avoid its worst November since 2008",
              "https://finance.yahoo.com/markets/stocks/articles/one-day-left-p-500-123839098.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 76.89,
            "date": "2026-11-27",
            "researchPrice": 76.89,
            "researchDate": "2026-11-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $658M (min $50M), price $76.89"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $76.7"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+40.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.3% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.51 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.3,
            "sma20": 76.7,
            "sma50": 73.41,
            "sma200": 70.17,
            "rs1m": 11.11,
            "rs3m": 17.37,
            "fromHigh52": -3.85,
            "fromLow52": 40.57,
            "avgValue20": 657992267,
            "extAtr": 0.11
          }
        },
        {
          "market": "IN",
          "symbol": "LAURUSLABS",
          "yahoo": "LAURUSLABS.NS",
          "name": "Laurus Labs",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 2504.4,
          "refDate": "2026-11-27",
          "buyLow": 2473.4,
          "buyHigh": 2519.9,
          "target": 2593.55,
          "stop": 2438.5,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 29 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹2,504.40 on 2026-11-27, above a rising 50-day average (₹2,158.55).",
            "Relative strength: +29.0 pts vs the Nifty 50 over 3 months and +4.4 pts over 1 month.",
            "Position: 1.8 ATR above its 20-day average (₹2,367.93), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/27)",
              "₹2,504.40"
            ],
            [
              "3-month vs index",
              "+29.0 pts"
            ],
            [
              "1-month vs index",
              "+4.4 pts"
            ],
            [
              "vs 20-day avg",
              "+1.8 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Laurus Labs (LAURUSLABS.NS) quote",
              "https://finance.yahoo.com/quote/LAURUSLABS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 2504.4,
            "date": "2026-11-27",
            "researchPrice": 2504.4,
            "researchDate": "2026-11-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹740 cr (min ₹100 cr), price ₹2,504.4"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2367.93"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+172.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.09% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.09,
            "sma20": 2367.93,
            "sma50": 2158.55,
            "sma200": 1570.74,
            "rs1m": 4.36,
            "rs3m": 28.97,
            "fromHigh52": -1.09,
            "fromLow52": 172.83,
            "avgValue20": 7404831119,
            "extAtr": 1.76
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 11560.0,
          "refDate": "2026-11-27",
          "buyLow": 11439.0,
          "buyHigh": 11620.5,
          "target": 11907.85,
          "stop": 11302.9,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 27 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹11,560.00 on 2026-11-27, above a rising 50-day average (₹9,943.79).",
            "Relative strength: +27.0 pts vs the Nifty 50 over 3 months and +9.1 pts over 1 month.",
            "Position: 2.2 ATR above its 20-day average (₹10,877.98), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/27)",
              "₹11,560.00"
            ],
            [
              "3-month vs index",
              "+27.0 pts"
            ],
            [
              "1-month vs index",
              "+9.1 pts"
            ],
            [
              "vs 20-day avg",
              "+2.2 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 11560.0,
            "date": "2026-11-27",
            "researchPrice": 11560.0,
            "researchDate": "2026-11-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹915 cr (min ₹100 cr), price ₹11,560.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹10877.98"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+104.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.62% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.62,
            "sma20": 10877.98,
            "sma50": 9943.79,
            "sma200": 7744.37,
            "rs1m": 9.05,
            "rs3m": 26.97,
            "fromHigh52": -2.23,
            "fromLow52": 104.69,
            "avgValue20": 9150474477,
            "extAtr": 2.25
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1222.15,
          "refDate": "2026-11-27",
          "buyLow": 1204.05,
          "buyHigh": 1231.2,
          "target": 1274.25,
          "stop": 1183.65,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 16 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,222.15 on 2026-11-27, above a rising 50-day average (₹1,063.41).",
            "Relative strength: +15.6 pts vs the Nifty 50 over 3 months and +13.6 pts over 1 month.",
            "Position: 1.8 ATR above its 20-day average (₹1,142.89), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/27)",
              "₹1,222.15"
            ],
            [
              "3-month vs index",
              "+15.6 pts"
            ],
            [
              "1-month vs index",
              "+13.6 pts"
            ],
            [
              "vs 20-day avg",
              "+1.8 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1222.15,
            "date": "2026-11-27",
            "researchPrice": 1222.15,
            "researchDate": "2026-11-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹205 cr (min ₹100 cr), price ₹1,222.15"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1142.89"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +13.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+98.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.71% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.71,
            "sma20": 1142.89,
            "sma50": 1063.41,
            "sma200": 905.96,
            "rs1m": 13.56,
            "rs3m": 15.6,
            "fromHigh52": -4.36,
            "fromLow52": 98.76,
            "avgValue20": 2052884698,
            "extAtr": 1.75
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – Dow, S&P 500, Nasdaq end holiday week with gains as AI stocks rebound (27 Nov 2026)",
          "https://finance.yahoo.com/markets/live/stock-market-today-firday-november-27-dow-sp-500-nasdaq-black-friday-holiday-091152065.html"
        ],
        [
          "Yahoo Finance – Stock Market Today, Nov. 27: S&P 500 posts best week in 19 months",
          "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-nov-27-215016732.html"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ]
      ]
    },
    {
      "id": "2026-11-30-weekly",
      "horizon": "weekly",
      "date": "2026-11-30",
      "horizonDays": 7,
      "expires": "2026-12-07",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7297.49,
          "summary": "Risk-off: the S&P 500 closed at 7,297.49 on 2026-11-27, below its 50-day average (7,596), after a week of hot PCE inflation data, new tariffs and chip-stock swings. No weekly pick this week: the screen's leaders had no dated, stock-specific catalyst from the last 7 days that we could confirm from fresh sources. Costco's November sales report (early December) was the closest candidate, but its supporting sources are older than 7 days, and this week's earnings (Dollar General, Ulta and others) are binary events. The list is not padded; see the daily and monthly lists."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25607.2,
          "summary": "Risk-on: the Nifty 50 closed at 25,607.20 on 2026-11-27, above its rising 50-day (23,660) and 200-day (24,003) averages. No weekly pick this week: results season is over, no fresh broker upgrade or order win in the screen could be confirmed, and the two scheduled events in the window (the Q2 GDP release and the RBI policy decision in early December) cut both ways for banks, the largest group in the screen. The list is not padded; see the daily and monthly lists."
        }
      },
      "picks": [],
      "marketSources": [
        [
          "Yahoo Finance – How major US stock indexes fared Wednesday 11/25/2026",
          "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-211718440.html"
        ],
        [
          "Entrepreneur India – RBI's December policy on a knife-edge",
          "https://india.entrepreneur.com/news-and-trends/rbis-december-policy-on-a-knife-edge-as-emkay-flags/500317"
        ],
        [
          "Business Today – India's Q2 GDP seen at 7.5%",
          "https://www.businesstoday.in/india/story/indias-growth-engine-holds-firm-q2-gdp-seen-at-7-5-567277-2026-11-13"
        ]
      ]
    },
    {
      "id": "2026-11-27-daily",
      "horizon": "daily",
      "date": "2026-11-27",
      "horizonDays": 1,
      "expires": "2026-11-27",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7182.78,
          "summary": "Risk-off: the S&P 500 closed at 7,182.78 on 2026-11-25 (-0.25%, after being down 3.2% intraday on hot PCE inflation and new tariffs), below its 50-day average (7,603). This is a Plan B list: no screen stock had a fresh catalyst for today, so these are leaders resting on their 20-day averages ('setup' basis), max 3 in risk-off. Today is a half-day session (close 1 p.m. ET). The learned daily US target (1.12 ATR) is in force."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25884.5,
          "summary": "Risk-on: the Nifty 50 closed at 25,884.50 on 2026-11-26, above its rising 50-day (23,616) and 200-day (24,004) averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and only 1 met the Plan B setup limits (at least 3 are needed), so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "HCA",
          "yahoo": "HCA",
          "name": "HCA Healthcare",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 491.01,
          "refDate": "2026-11-25",
          "buyLow": 484.6,
          "buyHigh": 494.21,
          "target": 507.43,
          "stop": 477.39,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a hospital-operator leader sitting right on its 20-day average.",
          "reasons": [
            "Up 24.2 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $491.01 on 2026-11-25, 0.1 ATR above its 20-day average ($489.40).",
            "Rose 1.9% on 25 Nov while the S&P 500 dipped 0.3% after a 3.2% intraday drop on hot PCE inflation and new tariffs."
          ],
          "data": [
            [
              "Close (11/25)",
              "$491.01"
            ],
            [
              "3-month vs index",
              "+24.2 pts"
            ],
            [
              "20-day avg",
              "$489.40"
            ],
            [
              "25/11 move",
              "+1.9%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Today is a half-day session (US close 1 p.m. ET).",
          "sources": [
            [
              "Yahoo Finance – Dow erases losses to end positive, S&P 500 and Nasdaq recover ground (25 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-wednesday-november-25-dow-sp-500-nasdaq-pce-inflation-data-091428237.html"
            ],
            [
              "CNBC – Stock market news for Nov. 25, 2026",
              "https://www.cnbc.com/2026/11/24/stock-market-today-live-updates-.html"
            ],
            [
              "Yahoo Finance – How major US stock indexes fared Wednesday 11/25/2026",
              "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-211718440.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 491.01,
            "date": "2026-11-25",
            "researchPrice": 491.01,
            "researchDate": "2026-11-25",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $647M (min $50M), price $491.01"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $489.4"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +16.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+38.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.26% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.26,
            "sma20": 489.4,
            "sma50": 463.2,
            "sma200": 444.75,
            "rs1m": 16.11,
            "rs3m": 24.18,
            "fromHigh52": -11.77,
            "fromLow52": 38.71,
            "avgValue20": 646755409,
            "extAtr": 0.1
          }
        },
        {
          "market": "US",
          "symbol": "COST",
          "yahoo": "COST",
          "name": "Costco",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 1086.81,
          "refDate": "2026-11-25",
          "buyLow": 1079.15,
          "buyHigh": 1090.64,
          "target": 1106.44,
          "stop": 1070.53,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a low-volatility retail leader holding above its 20-day average into the holiday shopping weekend.",
          "reasons": [
            "Up 23.4 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $1,086.81 on 2026-11-25, 0.8 ATR above its 20-day average ($1,072.25).",
            "The lowest-volatility pick here (ATR 1.8%), which suits a risk-off market and today's short session."
          ],
          "data": [
            [
              "Close (11/25)",
              "$1,086.81"
            ],
            [
              "3-month vs index",
              "+23.4 pts"
            ],
            [
              "20-day avg",
              "$1,072.25"
            ],
            [
              "25/11 move",
              "-0.5%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Today is a half-day session (US close 1 p.m. ET).",
          "sources": [
            [
              "Yahoo Finance – Dow erases losses to end positive, S&P 500 and Nasdaq recover ground (25 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-wednesday-november-25-dow-sp-500-nasdaq-pce-inflation-data-091428237.html"
            ],
            [
              "CNBC – Stock market news for Nov. 25, 2026",
              "https://www.cnbc.com/2026/11/24/stock-market-today-live-updates-.html"
            ],
            [
              "Yahoo Finance – How major US stock indexes fared Wednesday 11/25/2026",
              "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-211718440.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1086.81,
            "date": "2026-11-25",
            "researchPrice": 1086.81,
            "researchDate": "2026-11-25",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $2,862M (min $50M), price $1,086.81"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $1072.25"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +16.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+28.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.76% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.76,
            "sma20": 1072.25,
            "sma50": 997.98,
            "sma200": 980.53,
            "rs1m": 16.53,
            "rs3m": 23.37,
            "fromHigh52": -3.28,
            "fromLow52": 28.76,
            "avgValue20": 2862048198,
            "extAtr": 0.76
          }
        },
        {
          "market": "US",
          "symbol": "FISV",
          "yahoo": "FISV",
          "name": "Fiserv",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 59.78,
          "refDate": "2026-11-25",
          "buyLow": 58.9,
          "buyHigh": 60.22,
          "target": 62.04,
          "stop": 57.9,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a payments leader resting just above its 20-day average.",
          "reasons": [
            "Up 20.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $59.78 on 2026-11-25, 0.2 ATR above its 20-day average ($59.33).",
            "Rose 2.0% on 25 Nov while the S&P 500 dipped 0.3%; payment volumes are a Black Friday theme."
          ],
          "data": [
            [
              "Close (11/25)",
              "$59.78"
            ],
            [
              "3-month vs index",
              "+20.8 pts"
            ],
            [
              "20-day avg",
              "$59.33"
            ],
            [
              "25/11 move",
              "+2.0%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Today is a half-day session (US close 1 p.m. ET).",
          "sources": [
            [
              "Yahoo Finance – Dow erases losses to end positive, S&P 500 and Nasdaq recover ground (25 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-wednesday-november-25-dow-sp-500-nasdaq-pce-inflation-data-091428237.html"
            ],
            [
              "CNBC – Stock market news for Nov. 25, 2026",
              "https://www.cnbc.com/2026/11/24/stock-market-today-live-updates-.html"
            ],
            [
              "Yahoo Finance – How major US stock indexes fared Wednesday 11/25/2026",
              "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-211718440.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 59.78,
            "date": "2026-11-25",
            "researchPrice": 59.78,
            "researchDate": "2026-11-25",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $534M (min $50M), price $59.78"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $59.33"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +33.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+36.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.69% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.49 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.69,
            "sma20": 59.33,
            "sma50": 51.82,
            "sma200": 54.42,
            "rs1m": 33.11,
            "rs3m": 20.78,
            "fromHigh52": -15.1,
            "fromLow52": 36.27,
            "avgValue20": 533712300,
            "extAtr": 0.2
          }
        },
        {
          "market": "IN",
          "symbol": "LAURUSLABS",
          "yahoo": "LAURUSLABS.NS",
          "name": "Laurus Labs",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 2505.0,
          "refDate": "2026-11-26",
          "buyLow": 2472.75,
          "buyHigh": 2521.15,
          "target": 2597.75,
          "stop": 2436.45,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 32 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹2,505.00 on 2026-11-26, above a rising 50-day average (₹2,147.84).",
            "Relative strength: +32.2 pts vs the Nifty 50 over 3 months and +7.9 pts over 1 month.",
            "Position: 1.9 ATR above its 20-day average (₹2,351.80), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/26)",
              "₹2,505.00"
            ],
            [
              "3-month vs index",
              "+32.2 pts"
            ],
            [
              "1-month vs index",
              "+7.9 pts"
            ],
            [
              "vs 20-day avg",
              "+1.9 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Laurus Labs (LAURUSLABS.NS) quote",
              "https://finance.yahoo.com/quote/LAURUSLABS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 2505.0,
            "date": "2026-11-26",
            "researchPrice": 2505.0,
            "researchDate": "2026-11-26",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹737 cr (min ₹100 cr), price ₹2,505.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2351.8"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+172.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.22% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.22,
            "sma20": 2351.8,
            "sma50": 2147.84,
            "sma200": 1563.09,
            "rs1m": 7.91,
            "rs3m": 32.21,
            "fromHigh52": -0.48,
            "fromLow52": 172.89,
            "avgValue20": 7370272838,
            "extAtr": 1.9
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 11631.0,
          "refDate": "2026-11-26",
          "buyLow": 11506.7,
          "buyHigh": 11693.15,
          "target": 11988.35,
          "stop": 11366.85,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 30 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹11,631.00 on 2026-11-26, above a rising 50-day average (₹9,899.03).",
            "Relative strength: +30.0 pts vs the Nifty 50 over 3 months and +14.8 pts over 1 month.",
            "Position: 2.8 ATR above its 20-day average (₹10,777.90), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/26)",
              "₹11,631.00"
            ],
            [
              "3-month vs index",
              "+30.0 pts"
            ],
            [
              "1-month vs index",
              "+14.8 pts"
            ],
            [
              "vs 20-day avg",
              "+2.8 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 11631.0,
            "date": "2026-11-26",
            "researchPrice": 11631.0,
            "researchDate": "2026-11-26",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹929 cr (min ₹100 cr), price ₹11,631.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹10777.9"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+106.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.67% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.67,
            "sma20": 10777.9,
            "sma50": 9899.03,
            "sma200": 7717.61,
            "rs1m": 14.76,
            "rs3m": 30.02,
            "fromHigh52": -1.63,
            "fromLow52": 105.95,
            "avgValue20": 9288238553,
            "extAtr": 2.75
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1215.25,
          "refDate": "2026-11-26",
          "buyLow": 1197.0,
          "buyHigh": 1224.35,
          "target": 1267.7,
          "stop": 1176.5,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 16 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,215.25 on 2026-11-26, above a rising 50-day average (₹1,059.50).",
            "Relative strength: +15.9 pts vs the Nifty 50 over 3 months and +16.4 pts over 1 month.",
            "Position: 1.9 ATR above its 20-day average (₹1,130.18), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/26)",
              "₹1,215.25"
            ],
            [
              "3-month vs index",
              "+15.9 pts"
            ],
            [
              "1-month vs index",
              "+16.4 pts"
            ],
            [
              "vs 20-day avg",
              "+1.9 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1215.25,
            "date": "2026-11-26",
            "researchPrice": 1215.25,
            "researchDate": "2026-11-26",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹196 cr (min ₹100 cr), price ₹1,215.25"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1130.18"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +16.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+97.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.75% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.75,
            "sma20": 1130.18,
            "sma50": 1059.5,
            "sma200": 903.81,
            "rs1m": 16.44,
            "rs3m": 15.87,
            "fromHigh52": -4.9,
            "fromLow52": 97.63,
            "avgValue20": 1961876139,
            "extAtr": 1.87
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – Dow erases losses to end positive, S&P 500 and Nasdaq recover ground (25 Nov 2026)",
          "https://finance.yahoo.com/markets/live/stock-market-today-wednesday-november-25-dow-sp-500-nasdaq-pce-inflation-data-091428237.html"
        ],
        [
          "CNBC – Stock market news for Nov. 25, 2026",
          "https://www.cnbc.com/2026/11/24/stock-market-today-live-updates-.html"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ]
      ]
    },
    {
      "id": "2026-11-26-daily",
      "horizon": "daily",
      "date": "2026-11-26",
      "horizonDays": 1,
      "expires": "2026-11-26",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7182.78,
          "closed": true,
          "summary": "Risk-off: the S&P 500 closed at 7,182.78 on 2026-11-25, below its 50-day average (7,603). US markets are closed today, Thu 26 Nov, for Thanksgiving (Friday is a shortened session), so there are no US daily picks."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25819.25,
          "summary": "Risk-on: the Nifty 50 closed at 25,819.25 on 2026-11-25 (+1.85%), above its rising 50-day (23,568) and 200-day (24,000) averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news, and only 2 met the Plan B setup limits (at least 3 are needed), so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "IN",
          "symbol": "LAURUSLABS",
          "yahoo": "LAURUSLABS.NS",
          "name": "Laurus Labs",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 2460.0,
          "refDate": "2026-11-25",
          "buyLow": 2427.45,
          "buyHigh": 2476.25,
          "target": 2553.55,
          "stop": 2390.85,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 30 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹2,460.00 on 2026-11-25, above a rising 50-day average (₹2,136.64).",
            "Relative strength: +30.1 pts vs the Nifty 50 over 3 months and +10.6 pts over 1 month.",
            "Position: 1.6 ATR above its 20-day average (₹2,333.65), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/25)",
              "₹2,460.00"
            ],
            [
              "3-month vs index",
              "+30.1 pts"
            ],
            [
              "1-month vs index",
              "+10.6 pts"
            ],
            [
              "vs 20-day avg",
              "+1.6 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Laurus Labs (LAURUSLABS.NS) quote",
              "https://finance.yahoo.com/quote/LAURUSLABS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 2460.0,
            "date": "2026-11-25",
            "researchPrice": 2460.0,
            "researchDate": "2026-11-25",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹731 cr (min ₹100 cr), price ₹2,460.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2333.65"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+168.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.31% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.31,
            "sma20": 2333.65,
            "sma50": 2136.64,
            "sma200": 1555.34,
            "rs1m": 10.63,
            "rs3m": 30.05,
            "fromHigh52": -1.13,
            "fromLow52": 167.99,
            "avgValue20": 7307282698,
            "extAtr": 1.55
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1230.1,
          "refDate": "2026-11-25",
          "buyLow": 1211.8,
          "buyHigh": 1239.25,
          "target": 1282.7,
          "stop": 1191.25,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 18 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,230.10 on 2026-11-25, above a rising 50-day average (₹1,055.49).",
            "Relative strength: +17.8 pts vs the Nifty 50 over 3 months and +18.6 pts over 1 month.",
            "Position: 2.5 ATR above its 20-day average (₹1,117.87), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/25)",
              "₹1,230.10"
            ],
            [
              "3-month vs index",
              "+17.8 pts"
            ],
            [
              "1-month vs index",
              "+18.6 pts"
            ],
            [
              "vs 20-day avg",
              "+2.5 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1230.1,
            "date": "2026-11-25",
            "researchPrice": 1230.1,
            "researchDate": "2026-11-25",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹194 cr (min ₹100 cr), price ₹1,230.1"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1117.87"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +18.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+100.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.72% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.72,
            "sma20": 1117.87,
            "sma50": 1055.49,
            "sma200": 901.46,
            "rs1m": 18.63,
            "rs3m": 17.79,
            "fromHigh52": -3.73,
            "fromLow52": 100.05,
            "avgValue20": 1941282966,
            "extAtr": 2.45
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 148.61,
          "refDate": "2026-11-25",
          "buyLow": 146.8,
          "buyHigh": 149.5,
          "target": 153.85,
          "stop": 144.75,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 21 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹148.61 on 2026-11-25, above a rising 50-day average (₹124.20).",
            "Relative strength: +21.1 pts vs the Nifty 50 over 3 months and +9.2 pts over 1 month.",
            "Position: 2.8 ATR above its 20-day average (₹135.77), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/25)",
              "₹148.61"
            ],
            [
              "3-month vs index",
              "+21.1 pts"
            ],
            [
              "1-month vs index",
              "+9.2 pts"
            ],
            [
              "vs 20-day avg",
              "+2.8 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Punjab National Bank (PNB.NS) quote",
              "https://finance.yahoo.com/quote/PNB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 148.61,
            "date": "2026-11-25",
            "researchPrice": 148.61,
            "researchDate": "2026-11-25",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹530 cr (min ₹100 cr), price ₹148.61"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹135.77"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+50.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.06% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.68 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.06,
            "sma20": 135.77,
            "sma50": 124.2,
            "sma200": 115.27,
            "rs1m": 9.22,
            "rs3m": 21.05,
            "fromHigh52": -5.04,
            "fromLow52": 50.87,
            "avgValue20": 5300192306,
            "extAtr": 2.83
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ],
        [
          "Wright Research – NSE F&O ban list",
          "https://www.wrightresearch.in/stocks/fo-ban-list/"
        ]
      ]
    },
    {
      "id": "2026-11-25-daily",
      "horizon": "daily",
      "date": "2026-11-25",
      "horizonDays": 1,
      "expires": "2026-11-25",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7201.09,
          "summary": "Risk-off: the S&P 500 closed at 7,201.09 on 2026-11-24 (-0.5%), below its 50-day average (7,610), as chip stocks fell 7.9% and the Dow rose on a rotation into value. This is a Plan B list: no screen stock had a fresh catalyst for today, so these are leaders resting on their 20-day averages ('setup' basis), max 3 in risk-off. The learned daily US target (1.12 ATR) is in force. Markets close Thursday for Thanksgiving."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25349.65,
          "summary": "Risk-on: the Nifty 50 closed at 25,349.65 on 2026-11-23 (-1.75%), still above its 50-day (23,520) and 200-day (23,997) averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news, only 2 met the Plan B setup limits (at least 3 are needed), so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "LLY",
          "yahoo": "LLY",
          "name": "Eli Lilly",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 1407.59,
          "refDate": "2026-11-24",
          "buyLow": 1390.52,
          "buyHigh": 1416.13,
          "target": 1451.34,
          "stop": 1371.31,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a health-care leader resting on its 20-day average as investors rotated out of chips into defensives.",
          "reasons": [
            "Up 24.5 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $1,407.59 on 24 Nov, 0.3 ATR above its 20-day average ($1,394.47).",
            "Rose 3.2% on 24 Nov while the S&P 500 fell 0.5% and chip stocks dropped 7.9%."
          ],
          "data": [
            [
              "Close (11/24)",
              "$1,407.59"
            ],
            [
              "3-month vs index",
              "+24.5 pts"
            ],
            [
              "20-day avg",
              "$1,394.47"
            ],
            [
              "24 Nov move",
              "+3.1%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. US markets close Thursday for Thanksgiving.",
          "sources": [
            [
              "Yahoo Finance – Dow rises, S&P 500 and Nasdaq decline as chip sector tumbles (24 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-november-24-dow-sp-500-nasdaq-chip-stocks-nvidia-140629923.html"
            ],
            [
              "Yahoo Finance – Tech sell-off drags Nasdaq as Dow gains on value rotation (24 Nov)",
              "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-nov-24-221148355.html"
            ],
            [
              "Yahoo Finance – Dow brushes off tech rout, tariff worries to add 423 points",
              "https://finance.yahoo.com/markets/stocks/articles/dow-brushes-off-tech-rout-211300452.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1407.59,
            "date": "2026-11-24",
            "researchPrice": 1407.59,
            "researchDate": "2026-11-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $4,558M (min $50M), price $1,407.59"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $1394.47"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +16.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+65.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.03% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.03,
            "sma20": 1394.47,
            "sma50": 1276.87,
            "sma200": 1121.25,
            "rs1m": 16.24,
            "rs3m": 24.52,
            "fromHigh52": -4.59,
            "fromLow52": 65.5,
            "avgValue20": 4557550736,
            "extAtr": 0.31
          }
        },
        {
          "market": "US",
          "symbol": "TYL",
          "yahoo": "TYL",
          "name": "Tyler Technologies",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 412.49,
          "refDate": "2026-11-24",
          "buyLow": 407.05,
          "buyHigh": 415.21,
          "target": 426.43,
          "stop": 400.93,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a government-software leader sitting on its 20-day average.",
          "reasons": [
            "Up 23.1 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $412.49 on 24 Nov, 0.2 ATR above its 20-day average ($409.90).",
            "Rose 1.4% on 24 Nov despite the Nasdaq's 1.5% fall; its revenue comes from long public-sector contracts, not chips."
          ],
          "data": [
            [
              "Close (11/24)",
              "$412.49"
            ],
            [
              "3-month vs index",
              "+23.1 pts"
            ],
            [
              "20-day avg",
              "$409.90"
            ],
            [
              "24 Nov move",
              "+1.4%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. US markets close Thursday for Thanksgiving.",
          "sources": [
            [
              "Yahoo Finance – Dow rises, S&P 500 and Nasdaq decline as chip sector tumbles (24 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-november-24-dow-sp-500-nasdaq-chip-stocks-nvidia-140629923.html"
            ],
            [
              "Yahoo Finance – Tech sell-off drags Nasdaq as Dow gains on value rotation (24 Nov)",
              "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-nov-24-221148355.html"
            ],
            [
              "Yahoo Finance – Dow brushes off tech rout, tariff worries to add 423 points",
              "https://finance.yahoo.com/markets/stocks/articles/dow-brushes-off-tech-rout-211300452.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 412.49,
            "date": "2026-11-24",
            "researchPrice": 412.49,
            "researchDate": "2026-11-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $353M (min $50M), price $412.49"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $409.9"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +13.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+52.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.3% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.3,
            "sma20": 409.9,
            "sma50": 371.16,
            "sma200": 337.89,
            "rs1m": 12.96,
            "rs3m": 23.15,
            "fromHigh52": -12.93,
            "fromLow52": 52.37,
            "avgValue20": 353199919,
            "extAtr": 0.19
          }
        },
        {
          "market": "US",
          "symbol": "MAS",
          "yahoo": "MAS",
          "name": "Masco",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 85.1,
          "refDate": "2026-11-24",
          "buyLow": 84.1,
          "buyHigh": 85.6,
          "target": 87.67,
          "stop": 82.97,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a home-products leader holding just above its 20-day average.",
          "reasons": [
            "Up 21.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $85.10 on 24 Nov, 0.7 ATR above its 20-day average ($83.40).",
            "Held flat (-0.1%) on 24 Nov as the Dow rose 0.9% on a rotation into value stocks."
          ],
          "data": [
            [
              "Close (11/24)",
              "$85.10"
            ],
            [
              "3-month vs index",
              "+21.8 pts"
            ],
            [
              "20-day avg",
              "$83.40"
            ],
            [
              "24 Nov move",
              "-0.1%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. US markets close Thursday for Thanksgiving.",
          "sources": [
            [
              "Yahoo Finance – Dow rises, S&P 500 and Nasdaq decline as chip sector tumbles (24 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-november-24-dow-sp-500-nasdaq-chip-stocks-nvidia-140629923.html"
            ],
            [
              "Yahoo Finance – Tech sell-off drags Nasdaq as Dow gains on value rotation (24 Nov)",
              "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-nov-24-221148355.html"
            ],
            [
              "Yahoo Finance – Dow brushes off tech rout, tariff worries to add 423 points",
              "https://finance.yahoo.com/markets/stocks/articles/dow-brushes-off-tech-rout-211300452.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 85.1,
            "date": "2026-11-24",
            "researchPrice": 85.1,
            "researchDate": "2026-11-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $182M (min $50M), price $85.1"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $83.4"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +18.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+46.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.95% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.95,
            "sma20": 83.4,
            "sma50": 75.63,
            "sma200": 72.15,
            "rs1m": 18.9,
            "rs3m": 21.81,
            "fromHigh52": -3.14,
            "fromLow52": 46.32,
            "avgValue20": 181577165,
            "extAtr": 0.68
          }
        },
        {
          "market": "IN",
          "symbol": "LAURUSLABS",
          "yahoo": "LAURUSLABS.NS",
          "name": "Laurus Labs",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 2370.7,
          "refDate": "2026-11-23",
          "buyLow": 2338.4,
          "buyHigh": 2386.85,
          "target": 2463.55,
          "stop": 2302.1,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 25 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹2,370.70 on 23 Nov, above a rising 50-day average (₹2,126.18).",
            "Relative strength: +25.3 pts vs the Nifty 50 over 3 months and +6.7 pts over 1 month.",
            "Position: 0.7 ATR above its 20-day average (₹2,313.59), not stretched."
          ],
          "data": [
            [
              "Close (11/23)",
              "₹2,370.70"
            ],
            [
              "3-month vs index",
              "+25.3 pts"
            ],
            [
              "1-month vs index",
              "+6.7 pts"
            ],
            [
              "vs 20-day avg",
              "+0.7 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Laurus Labs (LAURUSLABS.NS) quote",
              "https://finance.yahoo.com/quote/LAURUSLABS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 2370.7,
            "date": "2026-11-23",
            "researchPrice": 2370.7,
            "researchDate": "2026-11-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹713 cr (min ₹100 cr), price ₹2,370.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2313.59"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+158.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.41% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.41,
            "sma20": 2313.59,
            "sma50": 2126.18,
            "sma200": 1547.86,
            "rs1m": 6.66,
            "rs3m": 25.29,
            "fromHigh52": -4.71,
            "fromLow52": 158.26,
            "avgValue20": 7131952202,
            "extAtr": 0.71
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 11203.0,
          "refDate": "2026-11-23",
          "buyLow": 11081.1,
          "buyHigh": 11263.95,
          "target": 11553.4,
          "stop": 10944.0,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 26 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹11,203.00 on 23 Nov, above a rising 50-day average (₹9,810.61).",
            "Relative strength: +26.1 pts vs the Nifty 50 over 3 months and +10.6 pts over 1 month.",
            "Position: 2.2 ATR above its 20-day average (₹10,538.30), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/23)",
              "₹11,203.00"
            ],
            [
              "3-month vs index",
              "+26.1 pts"
            ],
            [
              "1-month vs index",
              "+10.6 pts"
            ],
            [
              "vs 20-day avg",
              "+2.2 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 11203.0,
            "date": "2026-11-23",
            "researchPrice": 11203.0,
            "researchDate": "2026-11-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹917 cr (min ₹100 cr), price ₹11,203.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹10538.3"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+98.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.72% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.72,
            "sma20": 10538.3,
            "sma50": 9810.61,
            "sma200": 7660.9,
            "rs1m": 10.55,
            "rs3m": 26.11,
            "fromHigh52": -5.25,
            "fromLow52": 98.37,
            "avgValue20": 9171005162,
            "extAtr": 2.18
          }
        },
        {
          "market": "IN",
          "symbol": "MOTILALOFS",
          "yahoo": "MOTILALOFS.NS",
          "name": "Motilal Oswal Financial Services",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1235.0,
          "refDate": "2026-11-23",
          "buyLow": 1216.1,
          "buyHigh": 1244.45,
          "target": 1289.3,
          "stop": 1194.85,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 22 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹1,235.00 on 23 Nov, above a rising 50-day average (₹1,051.39).",
            "Relative strength: +22.3 pts vs the Nifty 50 over 3 months and +14.7 pts over 1 month.",
            "Position: 2.8 ATR above its 20-day average (₹1,103.03), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (11/23)",
              "₹1,235.00"
            ],
            [
              "3-month vs index",
              "+22.3 pts"
            ],
            [
              "1-month vs index",
              "+14.7 pts"
            ],
            [
              "vs 20-day avg",
              "+2.8 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motilal Oswal Financial Services (MOTILALOFS.NS) quote",
              "https://finance.yahoo.com/quote/MOTILALOFS.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1235.0,
            "date": "2026-11-23",
            "researchPrice": 1235.0,
            "researchDate": "2026-11-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹190 cr (min ₹100 cr), price ₹1,235.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1103.03"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+100.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.82% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.82,
            "sma20": 1103.03,
            "sma50": 1051.39,
            "sma200": 899.08,
            "rs1m": 14.68,
            "rs3m": 22.26,
            "fromHigh52": -3.35,
            "fromLow52": 100.85,
            "avgValue20": 1904064183,
            "extAtr": 2.8
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – Dow rises, S&P 500 and Nasdaq decline as chip sector tumbles (24 Nov 2026)",
          "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-november-24-dow-sp-500-nasdaq-chip-stocks-nvidia-140629923.html"
        ],
        [
          "Yahoo Finance – Tech sell-off drags Nasdaq as Dow gains on value rotation (24 Nov)",
          "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-nov-24-221148355.html"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ]
      ]
    },
    {
      "id": "2026-11-24-daily",
      "horizon": "daily",
      "date": "2026-11-24",
      "horizonDays": 1,
      "expires": "2026-11-24",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7237.17,
          "summary": "Risk-off: the S&P 500 closed at 7,237.17 on 2026-11-23, up 4.7% in its best day since April 2025 (Nvidia reinstated Jensen Huang), but still below its 50-day average (7,618). This is a Plan B list: no screen stock had a fresh catalyst for today's session, so these are leaders resting on their 20-day averages ('setup' basis), max 3 in risk-off. The learned daily US target (1.12 ATR) is in force."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25800.6,
          "summary": "Risk-on: the Nifty 50 last closed at 25,800.6 (2026-11-20 in our data). NSE is closed today, Tue 24 Nov, for Guru Nanak Jayanti, so there are no India daily picks.",
          "closed": true
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "MAR",
          "yahoo": "MAR",
          "name": "Marriott International",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 415.63,
          "refDate": "2026-11-23",
          "buyLow": 411.68,
          "buyHigh": 417.6,
          "target": 425.75,
          "stop": 407.24,
          "risk": "Medium",
          "thesis": "Plan B (setup): a travel leader sitting right on its 20-day average after Monday's broad rebound.",
          "reasons": [
            "Up 21.9 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $415.63 on 23 Nov, 0.0 ATR from its 20-day average ($415.40), a low-risk entry for a leader.",
            "Rose 2.2% on 23 Nov as the S&P 500 jumped 4.7%; Thanksgiving-week travel demand is a seasonal tailwind."
          ],
          "data": [
            [
              "Close (11/23)",
              "$415.63"
            ],
            [
              "3-month vs index",
              "+21.9 pts"
            ],
            [
              "20-day avg",
              "$415.40"
            ],
            [
              "23 Nov move",
              "+2.2%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. US markets close Thursday for Thanksgiving and trade a short session Friday.",
          "sources": [
            [
              "Yahoo Finance – Dow, S&P 500, Nasdaq post best day since April 2025 (23 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-monday-november-23-dow-sp-500-nasdaq-surge-after-nvidia-reinstates-jensen-huang-182039397.html"
            ],
            [
              "CNBC – Stock market news for Nov. 23, 2026",
              "https://www.cnbc.com/2026/11/22/stock-market-today-live-updates.html"
            ],
            [
              "Yahoo Finance – Trading Day: Market euphoria as Huang returns to Nvidia",
              "https://finance.yahoo.com/markets/stocks/articles/trading-day-market-euphoria-huang-220642616.html"
            ]
          ],
          "planB": true,
          "planBBasis": "setup",
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 415.63,
            "date": "2026-11-23",
            "researchPrice": 415.63,
            "researchDate": "2026-11-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $701M (min $50M), price $415.63"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $415.4"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+47.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.38% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.38,
            "sma20": 415.4,
            "sma50": 385.0,
            "sma200": 364.01,
            "rs1m": 11.45,
            "rs3m": 21.9,
            "fromHigh52": -4.08,
            "fromLow52": 47.37,
            "avgValue20": 701015362,
            "extAtr": 0.02
          }
        },
        {
          "market": "US",
          "symbol": "ALLE",
          "yahoo": "ALLE",
          "name": "Allegion",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 189.26,
          "refDate": "2026-11-23",
          "buyLow": 187.4,
          "buyHigh": 190.19,
          "target": 194.03,
          "stop": 185.31,
          "risk": "Medium",
          "thesis": "Plan B (setup): a steady security-products leader holding just above its 20-day average.",
          "reasons": [
            "Up 23.7 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $189.26 on 23 Nov, 0.3 ATR from its 20-day average ($187.93), a low-risk entry for a leader.",
            "Gained 3.1% on 23 Nov's rebound and stayed within 0.3 ATR of its 20-day average."
          ],
          "data": [
            [
              "Close (11/23)",
              "$189.26"
            ],
            [
              "3-month vs index",
              "+23.7 pts"
            ],
            [
              "20-day avg",
              "$187.93"
            ],
            [
              "23 Nov move",
              "+3.1%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. A failed rebound in the wider market would drag it back below the average.",
          "sources": [
            [
              "Yahoo Finance – Dow, S&P 500, Nasdaq post best day since April 2025 (23 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-monday-november-23-dow-sp-500-nasdaq-surge-after-nvidia-reinstates-jensen-huang-182039397.html"
            ],
            [
              "CNBC – Stock market news for Nov. 23, 2026",
              "https://www.cnbc.com/2026/11/22/stock-market-today-live-updates.html"
            ],
            [
              "Yahoo Finance – Trading Day: Market euphoria as Huang returns to Nvidia",
              "https://finance.yahoo.com/markets/stocks/articles/trading-day-market-euphoria-huang-220642616.html"
            ]
          ],
          "planB": true,
          "planBBasis": "setup",
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 189.26,
            "date": "2026-11-23",
            "researchPrice": 189.26,
            "researchDate": "2026-11-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $184M (min $50M), price $189.26"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $187.93"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+51.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.46% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.46,
            "sma20": 187.93,
            "sma50": 168.84,
            "sma200": 152.22,
            "rs1m": 10.81,
            "rs3m": 23.74,
            "fromHigh52": -3.15,
            "fromLow52": 51.41,
            "avgValue20": 184120363,
            "extAtr": 0.29
          }
        },
        {
          "market": "US",
          "symbol": "AAPL",
          "yahoo": "AAPL",
          "name": "Apple Inc.",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 349.08,
          "refDate": "2026-11-23",
          "buyLow": 345.75,
          "buyHigh": 350.74,
          "target": 357.6,
          "stop": 342.01,
          "risk": "Medium",
          "thesis": "Plan B (setup): a mega-cap leader on its 20-day average as tech led Monday's rebound.",
          "reasons": [
            "Up 18.4 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $349.08 on 23 Nov, 0.2 ATR from its 20-day average ($347.74), a low-risk entry for a leader.",
            "Tech led the 23 Nov rally (Nasdaq +6.5%); Apple rose 1.9% and is still beating the index over 3 months."
          ],
          "data": [
            [
              "Close (11/23)",
              "$349.08"
            ],
            [
              "3-month vs index",
              "+18.4 pts"
            ],
            [
              "20-day avg",
              "$347.74"
            ],
            [
              "23 Nov move",
              "+1.9%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Analysts called Monday a 'mechanical bounce' that may not last; reassess if the Nasdaq reverses.",
          "sources": [
            [
              "Yahoo Finance – Dow, S&P 500, Nasdaq post best day since April 2025 (23 Nov 2026)",
              "https://finance.yahoo.com/markets/live/stock-market-today-monday-november-23-dow-sp-500-nasdaq-surge-after-nvidia-reinstates-jensen-huang-182039397.html"
            ],
            [
              "CNBC – Stock market news for Nov. 23, 2026",
              "https://www.cnbc.com/2026/11/22/stock-market-today-live-updates.html"
            ],
            [
              "Yahoo Finance – Trading Day: Market euphoria as Huang returns to Nvidia",
              "https://finance.yahoo.com/markets/stocks/articles/trading-day-market-euphoria-huang-220642616.html"
            ]
          ],
          "planB": true,
          "planBBasis": "setup",
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 349.08,
            "date": "2026-11-23",
            "researchPrice": 349.08,
            "researchDate": "2026-11-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $17,497M (min $50M), price $349.08"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $347.74"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +5.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+43.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.38% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.38,
            "sma20": 347.74,
            "sma50": 342.13,
            "sma200": 303.6,
            "rs1m": 5.46,
            "rs3m": 18.37,
            "fromHigh52": -3.26,
            "fromLow52": 43.41,
            "avgValue20": 17497496992,
            "extAtr": 0.16
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – Dow, S&P 500, Nasdaq post best day since April 2025 (23 Nov 2026)",
          "https://finance.yahoo.com/markets/live/stock-market-today-monday-november-23-dow-sp-500-nasdaq-surge-after-nvidia-reinstates-jensen-huang-182039397.html"
        ],
        [
          "CNBC – Stock market news for Nov. 23, 2026",
          "https://www.cnbc.com/2026/11/22/stock-market-today-live-updates.html"
        ],
        [
          "Angel One – NSE/BSE holidays, November 2026",
          "https://www.angelone.in/news/market-updates/stock-market-nse-bse-holidays-this-month-november-2026"
        ]
      ]
    },
    {
      "id": "2026-11-23-daily",
      "horizon": "daily",
      "date": "2026-11-23",
      "horizonDays": 1,
      "expires": "2026-11-23",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 6910.39,
          "summary": "Risk-off: the S&P 500 closed at 6,910.39 on 2026-11-20, down 3.7% that day and below its falling 50-day average (7,625). This is a Plan B list: no screen stock had a fresh catalyst for today's session, so these are defensive leaders pulling back to their 20-day averages (the 'setup' basis), max 3 in risk-off. The learned daily US target (1.12 ATR) is in force. Thanksgiving is Thursday 26 Nov (market closed)."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25800.6,
          "summary": "Risk-on: the Nifty 50 closed at 25,800.6 on 2026-11-20, above its rising 50-day (23,486) and 200-day (23,998) averages. No India daily picks today: no screen stock had fresh news for this session, and a Plan B list needs at least 3 names. Only 2 strong leaders sit on their 20-day average (Laurus Labs, MCX), and the other 2 that meet the Plan B price limits (BSE, Patanjali Foods) have no sector-leadership or 4–7-day-old news we could verify. So we don't publish rather than pad the list."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "KR",
          "yahoo": "KR",
          "name": "Kroger",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 68.44,
          "refDate": "2026-11-20",
          "buyLow": 67.7,
          "buyHigh": 68.81,
          "target": 70.34,
          "stop": 66.86,
          "risk": "Medium",
          "thesis": "Plan B (setup): a defensive grocery leader that rose 0.7% on the day the S&P 500 fell 3.7%, sitting right on its 20-day average.",
          "reasons": [
            "Up 25.5 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $68.44 on 20 Nov, just 0.1 ATR above its 20-day average ($68.27), a low-risk entry for a leader.",
            "Gained 0.7% on 20 Nov while the S&P 500 fell 3.7%, the kind of defensive strength that holds up in a risk-off market."
          ],
          "data": [
            [
              "Close (11/20)",
              "$68.44"
            ],
            [
              "3-month vs index",
              "+25.5 pts"
            ],
            [
              "20-day avg",
              "$68.27"
            ],
            [
              "20 Nov move",
              "+0.7% (S&P -3.7%)"
            ]
          ],
          "watch": "Plan B: no fresh news, so size it smaller. Skip if it opens outside the buy zone. Q3 results are due in early December, after this session.",
          "sources": [
            [
              "CNBC – Stock market news for Nov. 20, 2026",
              "https://www.cnbc.com/2026/11/19/stock-market-today-live-updates.html"
            ],
            [
              "CNBC – Stocks making the biggest moves Friday (20 Nov 2026)",
              "https://www.cnbc.com/2026/11/20/stocks-moving-the-most-today-live-updates.html"
            ],
            [
              "Yahoo Finance – What investors will be watching this holiday week",
              "https://finance.yahoo.com/news/delayed-inflation-data-consumer-updates-230221923.html"
            ]
          ],
          "planB": true,
          "planBBasis": "setup",
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 68.44,
            "date": "2026-11-20",
            "researchPrice": 68.44,
            "researchDate": "2026-11-20",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $376M (min $50M), price $68.44"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $68.27"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+26.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.71% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.49 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.71,
            "sma20": 68.27,
            "sma50": 63.97,
            "sma200": 64.06,
            "rs1m": 10.67,
            "rs3m": 25.54,
            "fromHigh52": -10.63,
            "fromLow52": 26.39,
            "avgValue20": 375530142,
            "extAtr": 0.09
          }
        },
        {
          "market": "US",
          "symbol": "BRK-B",
          "yahoo": "BRK-B",
          "name": "Berkshire Hathaway",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 570.0,
          "refDate": "2026-11-20",
          "buyLow": 566.14,
          "buyHigh": 571.93,
          "target": 579.89,
          "stop": 561.8,
          "risk": "Medium",
          "thesis": "Plan B (setup): a low-volatility leader with a huge cash pile, holding its 20-day average through the sell-off.",
          "reasons": [
            "Up 22.7 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $570.00 on 20 Nov, 0.1 ATR above its 20-day average ($568.89), with the lowest volatility in this list (ATR 1.7%).",
            "Fell only 0.4% on 20 Nov while the S&P 500 dropped 3.7%."
          ],
          "data": [
            [
              "Close (11/20)",
              "$570.00"
            ],
            [
              "3-month vs index",
              "+22.7 pts"
            ],
            [
              "20-day avg",
              "$568.89"
            ],
            [
              "ATR",
              "1.7% of price"
            ]
          ],
          "watch": "Plan B: no fresh news, so size it smaller. Skip if it opens outside the buy zone. The target is small (+1.7%) because the stock moves slowly.",
          "sources": [
            [
              "CNBC – Stock market news for Nov. 20, 2026",
              "https://www.cnbc.com/2026/11/19/stock-market-today-live-updates.html"
            ],
            [
              "CNBC – Stocks making the biggest moves Friday (20 Nov 2026)",
              "https://www.cnbc.com/2026/11/20/stocks-moving-the-most-today-live-updates.html"
            ],
            [
              "Yahoo Finance – What investors will be watching this holiday week",
              "https://finance.yahoo.com/news/delayed-inflation-data-consumer-updates-230221923.html"
            ]
          ],
          "planB": true,
          "planBBasis": "setup",
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 570.0,
            "date": "2026-11-20",
            "researchPrice": 570.0,
            "researchDate": "2026-11-20",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $3,035M (min $50M), price $570.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $568.89"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+22.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.69% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.69,
            "sma20": 568.89,
            "sma50": 536.86,
            "sma200": 502.57,
            "rs1m": 14.04,
            "rs3m": 22.72,
            "fromHigh52": -4.51,
            "fromLow52": 22.84,
            "avgValue20": 3035035253,
            "extAtr": 0.12
          }
        },
        {
          "market": "US",
          "symbol": "RSG",
          "yahoo": "RSG",
          "name": "Republic Services",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 246.59,
          "refDate": "2026-11-20",
          "buyLow": 244.63,
          "buyHigh": 247.57,
          "target": 251.62,
          "stop": 242.42,
          "risk": "Medium",
          "thesis": "Plan B (setup): a steady waste-collection leader that ended flat on 20 Nov's sell-off, resting on its 20-day average.",
          "reasons": [
            "Up 20.2 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $246.59 on 20 Nov, 0.1 ATR above its 20-day average ($246.08).",
            "Rose 0.04% on 20 Nov while the S&P 500 fell 3.7%; waste collection is a non-cyclical, contract-based business."
          ],
          "data": [
            [
              "Close (11/20)",
              "$246.59"
            ],
            [
              "3-month vs index",
              "+20.2 pts"
            ],
            [
              "20-day avg",
              "$246.08"
            ],
            [
              "ATR",
              "2.0% of price"
            ]
          ],
          "watch": "Plan B: no fresh news, so size it smaller. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "CNBC – Stock market news for Nov. 20, 2026",
              "https://www.cnbc.com/2026/11/19/stock-market-today-live-updates.html"
            ],
            [
              "CNBC – Stocks making the biggest moves Friday (20 Nov 2026)",
              "https://www.cnbc.com/2026/11/20/stocks-moving-the-most-today-live-updates.html"
            ],
            [
              "Yahoo Finance – What investors will be watching this holiday week",
              "https://finance.yahoo.com/news/delayed-inflation-data-consumer-updates-230221923.html"
            ]
          ],
          "planB": true,
          "planBBasis": "setup",
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 246.59,
            "date": "2026-11-20",
            "researchPrice": 246.59,
            "researchDate": "2026-11-20",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $364M (min $50M), price $246.59"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $246.08"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+25.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.99% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.99,
            "sma20": 246.08,
            "sma50": 230.44,
            "sma200": 219.28,
            "rs1m": 11.77,
            "rs3m": 20.24,
            "fromHigh52": -3.97,
            "fromLow52": 25.55,
            "avgValue20": 363610983,
            "extAtr": 0.1
          }
        }
      ],
      "marketSources": [
        [
          "CNBC – Stock market news for Nov. 20, 2026",
          "https://www.cnbc.com/2026/11/19/stock-market-today-live-updates.html"
        ],
        [
          "CNBC – Stocks making the biggest moves Friday (20 Nov 2026)",
          "https://www.cnbc.com/2026/11/20/stocks-moving-the-most-today-live-updates.html"
        ],
        [
          "Kotak Neo – Closing Bell, 18 November 2026",
          "https://www.kotakneo.com/news/market-news/market-wrap-18-november-2026-profit-booking-and-a-drag-in-metal-stocks-pull-benchmarks-down/"
        ]
      ]
    },
    {
      "id": "2026-11-23-weekly",
      "horizon": "weekly",
      "date": "2026-11-23",
      "horizonDays": 7,
      "expires": "2026-11-30",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 6910.39,
          "summary": "Risk-off: the S&P 500 closed at 6,910.39 on 2026-11-20, below its falling 50-day average (7,625) after a 3.7% drop that day. No weekly pick this week: the screen's leaders either have no dated catalyst in the last 7 days or inside the week (Thanksgiving shortens it), or their news is already used in the monthly list, and this week's analyst upgrades (UnitedHealth, Humana, Schwab) went to stocks that fail the trend checks. The list is not padded; see the monthly list for current ideas."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25800.6,
          "summary": "Risk-on: the Nifty 50 closed at 25,800.6 on 2026-11-20, above its rising 50-day (23,486) and 200-day (23,998) averages. No weekly pick this week: results season ended in mid-November, so the screen's leaders (Divi's, Meesho, Laurus, Lenskart and others) have catalysts older than 7 days, and no fresh order win or broker upgrade inside the rules turned up. The list is not padded; see the monthly list for current ideas."
        }
      },
      "picks": [],
      "marketSources": [
        [
          "CNBC – Stocks making the biggest moves Friday (20 Nov 2026)",
          "https://www.cnbc.com/2026/11/20/stocks-moving-the-most-today-live-updates.html"
        ],
        [
          "CNBC – Stock market news for Nov. 20, 2026",
          "https://www.cnbc.com/2026/11/19/stock-market-today-live-updates.html"
        ],
        [
          "Upstox – Divi's Laboratories hits 52-week high on Q2 earnings",
          "https://upstox.com/news/market-news/stocks/divi-s-laboratories-shares-hit-52-week-high-on-robust-q2-earnings-analysts-flag-growth-opportunities/article-203214/"
        ]
      ]
    },
    {
      "id": "2026-11-23-monthly",
      "horizon": "monthly",
      "date": "2026-11-23",
      "horizonDays": 30,
      "expires": "2026-12-23",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 6910.39,
          "summary": "Risk-off: the S&P 500 closed at 6,910.39 on 2026-11-20, below its falling 50-day (7,625) and its 200-day (7,349) averages after a 3.7% drop that day (1-month -9.8%). So this list is capped at 3 and leans to steady, defensive leaders that are still rising, plus an exchange that gains from volatility. This catch-up list replaces the 1 Nov list, which was not published because the scheduler stopped; it runs to 23 Dec."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25800.6,
          "summary": "Risk-on: the Nifty 50 closed at 25,800.6 on 2026-11-20, above its rising 50-day (23,486) and 200-day (23,998) averages (1-month +13.1%). Many screen leaders have already run past brokers' targets or their catalysts are older than 21 days, so only 2 stocks with fresh, dated news qualify. Catch-up list for the missed 1 Nov run; it runs to 23 Dec."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "WMT",
          "yahoo": "WMT",
          "name": "Walmart",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 127.95,
          "refDate": "2026-11-20",
          "buyLow": 125.78,
          "buyHigh": 128.67,
          "target": 137.4,
          "stop": 122.14,
          "risk": "Low",
          "thesis": "Raised its full-year outlook for the third time this year on 19 Nov and keeps gaining share while the wider market sells off.",
          "reasons": [
            "Q3 FY27 (reported 19 Nov): revenue +5.2% to $188.8B and adjusted EPS 65¢ vs 64¢ expected; full-year sales growth lifted to 4.9–5.2% from 4–5%.",
            "US e-commerce grew 23% and advertising 37%, higher-margin businesses that support profit growth.",
            "Up about 30 pts vs the S&P 500 over 3 months (stock +20%, index -10%), above a rising 50-day average with modest volatility (ATR 2.3%)."
          ],
          "data": [
            [
              "Close (11/20)",
              "$127.95"
            ],
            [
              "3-month vs index",
              "+29.9 pts"
            ],
            [
              "Q3 revenue",
              "$188.8B (+5.2%)"
            ],
            [
              "FY27 sales growth guide",
              "4.9–5.2%"
            ]
          ],
          "watch": "No earnings inside this window (next report around February). AP noted the new outlook was more conservative than some analysts hoped; weak holiday-sales data or a deeper market sell-off could pull it toward the stop.",
          "sources": [
            [
              "AP via AJC – Walmart raises outlook for 3rd time this year after a solid quarter",
              "https://www.ajc.com/news/2026/11/walmart-raises-outlook-for-3rd-time-this-year-after-a-solid-quarter/"
            ],
            [
              "Supermarket News – Walmart raises full-year outlook after strong third-quarter sales",
              "https://www.supermarketnews.com/finance/walmart-raises-full-year-outlook-after-strong-third-quarter-sales-ecommerce-growth"
            ],
            [
              "Chain Store Age – Walmart beats Street Q3 EPS, sales; boosts full-year guidance",
              "https://chainstoreage.com/walmart-beats-street-q3-eps-sales-boosts-full-year-guidance"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 127.95,
            "date": "2026-11-20",
            "researchPrice": 127.95,
            "researchDate": "2026-11-20",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $2,982M (min $50M), price $127.95"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $116.65, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +29.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+25.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.26% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.26,
            "sma20": 125.33,
            "sma50": 116.65,
            "sma200": 118.99,
            "rs1m": 15.47,
            "rs3m": 29.85,
            "fromHigh52": -5.33,
            "fromLow52": 25.26,
            "avgValue20": 2982138042,
            "extAtr": 0.91
          }
        },
        {
          "market": "US",
          "symbol": "MCK",
          "yahoo": "MCK",
          "name": "McKesson",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 1069.43,
          "refDate": "2026-11-20",
          "buyLow": 1049.97,
          "buyHigh": 1075.92,
          "target": 1153.76,
          "stop": 1017.54,
          "risk": "Low",
          "thesis": "Fifth straight earnings beat and a raised profit outlook on 4 Nov, in a defensive business that holds up when markets fall.",
          "reasons": [
            "Q2 FY27 (4 Nov): revenue about $111B (+8%) and adjusted EPS $11.68 (+18%); FY27 adjusted EPS guidance raised to $45.60–46.40 from $44.20–45.00.",
            "GLP-1 drug distribution revenue reached $16B (+26%), and about $5B of share buybacks are planned this fiscal year.",
            "Up 32 pts vs the S&P 500 over 3 months, above a rising 50-day average and about 5% below its 52-week high."
          ],
          "data": [
            [
              "Close (11/20)",
              "$1,069.43"
            ],
            [
              "3-month vs index",
              "+32.1 pts"
            ],
            [
              "Q2 adj. EPS",
              "$11.68 (+18%)"
            ],
            [
              "FY27 EPS guide",
              "$45.60–46.40"
            ]
          ],
          "watch": "No earnings inside this window (next report early February). Drug-pricing or tariff headlines can hit distributors; skip if it opens above the buy zone.",
          "sources": [
            [
              "McKesson release (BusinessWire via Finviz) – Fiscal 2027 Q2 results, raises EPS guidance",
              "https://finviz.com/news/416008/mckesson-reports-fiscal-2027-second-quarter-results-and-raises-full-year-adjusted-eps-guidance"
            ],
            [
              "HME News – McKesson reports increase, raises guidance",
              "https://www.hmenews.com/article/mckesson-reports-increase-raises-guidance"
            ],
            [
              "Quartr – McKesson Q2 2027 earnings summary",
              "https://quartr.com/events/mckesson-corporation-mck-q2-2027_3shBRoXq"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1069.43,
            "date": "2026-11-20",
            "researchPrice": 1069.43,
            "researchDate": "2026-11-20",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $756M (min $50M), price $1,069.43"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $974.32, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +32.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+47.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.43% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.43,
            "sma20": 1045.53,
            "sma50": 974.32,
            "sma200": 879.78,
            "rs1m": 15.47,
            "rs3m": 32.09,
            "fromHigh52": -4.64,
            "fromLow52": 47.78,
            "avgValue20": 756248528,
            "extAtr": 0.92
          }
        },
        {
          "market": "US",
          "symbol": "CBOE",
          "yahoo": "CBOE",
          "name": "Cboe Global Markets",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 357.71,
          "refDate": "2026-11-20",
          "buyLow": 349.19,
          "buyHigh": 360.55,
          "target": 394.63,
          "stop": 334.99,
          "risk": "Medium",
          "thesis": "Options exchanges earn more when markets swing, and October already set records before November's sharp sell-off.",
          "reasons": [
            "October 2026 (reported early November): record index-options volume of 6.9M contracts a day, with SPX 0DTE options at a record 3.58M a day.",
            "The S&P 500 fell 3.7% on 20 Nov and about 10% in a month; volatility like this usually lifts hedging and options trading.",
            "November volume figures are due in early December, inside this window. The stock is up 26 pts vs the S&P 500 over 3 months, above a rising 50-day average."
          ],
          "data": [
            [
              "Close (11/20)",
              "$357.71"
            ],
            [
              "3-month vs index",
              "+25.8 pts"
            ],
            [
              "Oct index options ADV",
              "6.9M (record)"
            ],
            [
              "SPX 0DTE ADV",
              "3.58M (record)"
            ]
          ],
          "watch": "No earnings inside this window. If volatility fades quickly, volume hopes can unwind; reassess when the November volume report comes out in early December.",
          "sources": [
            [
              "Cboe – Market Metrics That Matter: October 2026 derivatives volume highlights",
              "https://www.cboe.com/insights/posts/market-metrics-that-matter-derivatives-october-2026-volume-highlights"
            ],
            [
              "Mondo Visione – Cboe reports trading volume for October 2026",
              "https://mondovisione.com/news/cboe-global-markets-reports-trading-volume-for-october-2026-2026114/"
            ],
            [
              "Cboe release via Finviz – Trading volume for October 2026",
              "https://finviz.com/news/416084/cboe-global-markets-reports-trading-volume-for-october-2026"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 357.71,
            "date": "2026-11-20",
            "researchPrice": 357.71,
            "researchDate": "2026-11-20",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $415M (min $50M), price $357.71"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $312.45, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +25.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+57.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.18% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.18,
            "sma20": 351.46,
            "sma50": 312.45,
            "sma200": 299.23,
            "rs1m": 18.98,
            "rs3m": 25.81,
            "fromHigh52": -5.81,
            "fromLow52": 57.48,
            "avgValue20": 414565639,
            "extAtr": 0.55
          }
        },
        {
          "market": "IN",
          "symbol": "ADANIPORTS",
          "yahoo": "ADANIPORTS.NS",
          "name": "Adani Ports and SEZ",
          "sector": "Services",
          "currency": "INR",
          "refPrice": 1917.0,
          "refDate": "2026-11-20",
          "buyLow": 1883.4,
          "buyHigh": 1928.2,
          "target": 2062.5,
          "stop": 1827.45,
          "risk": "Medium",
          "thesis": "Cargo volumes jumped 27% in October and the next monthly update lands inside this window.",
          "reasons": [
            "October 2026 cargo (reported early November): 51 MMT, up 27% year on year, led by dry cargo (+36%) and containers (+21%).",
            "Year-to-date port cargo is 331 MMT (+16%); the November cargo update is due in early December, inside this window.",
            "Above a rising 50-day average and 6.8 pts ahead of the Nifty 50 over 3 months, about 3% below its 52-week high."
          ],
          "data": [
            [
              "Close (11/20)",
              "₹1,917.00"
            ],
            [
              "3-month vs index",
              "+6.8 pts"
            ],
            [
              "Oct cargo",
              "51 MMT (+27%)"
            ],
            [
              "YTD cargo",
              "331 MMT (+16%)"
            ]
          ],
          "watch": "No results inside this window. Logistics rail volumes are down 10% year to date, and Adani-group headlines can move the stock sharply; skip if it opens above the buy zone.",
          "sources": [
            [
              "PSU Connect – Adani Ports handles 51 MMT cargo in October 2026, up 27%",
              "https://www.psuconnect.in/corporate-news/adani-ports-handles-51-mmt-cargo-in-october-2026-up-27-year-on-year"
            ],
            [
              "Angel One – Adani Ports in focus after October 2026 cargo volume rises 27%",
              "https://www.angelone.in/news/stocks/adani-ports-share-price-in-focus-after-october-2026-cargo-volume-rises-27-yoy"
            ],
            [
              "HDFC Sky – Adani Ports cargo volume rises 27 percent in October",
              "https://hdfcsky.com/news/adani-ports-cargo-volume-rises-27-percent-in-october"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1917.0,
            "date": "2026-11-20",
            "researchPrice": 1917.0,
            "researchDate": "2026-11-20",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹514 cr (min ₹100 cr), price ₹1,917.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg ₹1805.16, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +6.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+48.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.34% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.34,
            "sma20": 1868.74,
            "sma50": 1805.16,
            "sma200": 1689.0,
            "rs1m": -3.48,
            "rs3m": 6.83,
            "fromHigh52": -3.13,
            "fromLow52": 48.37,
            "avgValue20": 5143008610,
            "extAtr": 1.08
          }
        },
        {
          "market": "IN",
          "symbol": "LENSKART",
          "yahoo": "LENSKART.NS",
          "name": "Lenskart Solutions",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 744.35,
          "refDate": "2026-11-20",
          "buyLow": 727.8,
          "buyHigh": 749.85,
          "target": 816.05,
          "stop": 700.2,
          "risk": "Medium",
          "thesis": "Profit more than doubled in the September quarter (reported 4 Nov) and the stock is consolidating just below its record high.",
          "reasons": [
            "Q2 FY27 (4 Nov): net profit +125% to ₹232.5 cr and revenue +35.7% to ₹2,845 cr; India revenue +35.3%.",
            "Shares hit a record ₹767.4 after the results and have held near ₹745, while Jefferies and Equirus raised their targets.",
            "Above a rising 50-day average, 17.9% higher over a month and 9.2 pts ahead of the Nifty 50 over 3 months."
          ],
          "data": [
            [
              "Close (11/20)",
              "₹744.35"
            ],
            [
              "3-month vs index",
              "+9.2 pts"
            ],
            [
              "Q2 net profit",
              "₹232.5 cr (+125%)"
            ],
            [
              "Q2 revenue",
              "₹2,845 cr (+35.7%)"
            ]
          ],
          "watch": "No results inside this window. The valuation is rich (some analysts call it fully priced), and share sales by pre-IPO investors could weigh on the price; skip if it opens above the buy zone.",
          "sources": [
            [
              "Inc42 – Lenskart shares jump 11% to all-time high after Q2 profit more than doubles",
              "https://inc42.com/buzz/lenskart-shares-jump-11-to-all-time-high-after-q2-profit-more-than-doubles/"
            ],
            [
              "YourStory – Lenskart's profit doubles, revenue grows 36% in Q2",
              "https://yourstory.com/2026/11/lenskart-profit-doubles-revenue-grows-36-pc-in-q2"
            ],
            [
              "DSIJ – Lenskart share price jumps 8%; Q2 FY27 profit more than doubles",
              "https://insights.dsij.in/appmindshare/lenskart-share-price-jumps-8-q2-fy27-profit-more-than-doubles-store-expansion-and-manufacturing-scale-boost-margins"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 744.35,
            "date": "2026-11-20",
            "researchPrice": 744.35,
            "researchDate": "2026-11-20",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹411 cr (min ₹100 cr), price ₹744.35"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg ₹684.77, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +9.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+91.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.96% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.96,
            "sma20": 702.66,
            "sma50": 684.77,
            "sma200": 569.51,
            "rs1m": 4.8,
            "rs3m": 9.23,
            "fromHigh52": -2.41,
            "fromLow52": 91.5,
            "avgValue20": 4105522562,
            "extAtr": 1.89
          }
        }
      ],
      "marketSources": [
        [
          "AP via AJC – Walmart raises outlook (US market backdrop, 19 Nov)",
          "https://www.ajc.com/news/2026/11/walmart-raises-outlook-for-3rd-time-this-year-after-a-solid-quarter/"
        ],
        [
          "Cboe – October 2026 derivatives volume highlights",
          "https://www.cboe.com/insights/posts/market-metrics-that-matter-derivatives-october-2026-volume-highlights"
        ],
        [
          "YourStory – PhysicsWallah, Lenskart, Nykaa post stellar profits",
          "https://yourstory.com/2026/11/physicswallah-lenskart-nykaa-post-stellar-profits"
        ]
      ]
    },
    {
      "id": "2026-10-30-daily",
      "horizon": "daily",
      "date": "2026-10-30",
      "horizonDays": 1,
      "expires": "2026-10-30",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7720.39,
          "summary": "Risk-on: the S&P 500 closed at 7,720.39 on 2026-10-29 (−0.30%) as Alphabet fell about 12% on AI-spending worries while Microsoft rose on Azure growth. One standard pick, Mastercard; Amazon and Intel fell after hours on their results and are left out, and HCA (yesterday's pick) hit its target. Learned rule in force: US daily target 1.12 ATR."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 22936.75,
          "summary": "Risk-off: the Nifty 50 closed at 22,936.75 on 2026-10-29 (+1.05%), still below its 50- and 200-day averages, after a broad rally on Q2 earnings and easing crude. One standard pick, Trent, whose Q2 results came after the close; Adani Ports (yesterday's pick, +6.3%) isn't repeated without a new catalyst, and the list isn't padded."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "MA",
          "yahoo": "MA",
          "name": "Mastercard",
          "sector": "Financials / Payments",
          "currency": "USD",
          "refPrice": 635.7,
          "refDate": "2026-10-29",
          "buyLow": 631.02,
          "buyHigh": 638.04,
          "target": 647.7,
          "stop": 625.75,
          "risk": "Medium",
          "thesis": "Mastercard beat Q3 estimates on 29 Oct (adjusted EPS $5.31, revenue +14%) and the stock rose 4.2% on a down day for the S&P 500, a post-earnings drift setup.",
          "reasons": [
            "Q3 2026 (29 Oct, before the open): adjusted EPS $5.31 vs about $5.15 expected; net revenue $9.8B (+14%) vs about $9.65B expected; purchase volume +9%.",
            "The stock closed at $635.70 (+4.16%) on 29 Oct while the S&P 500 fell 0.3% on Alphabet's slide, so it held its post-results gain into the close.",
            "Low-volatility leader: ATR just 1.84% of price; above a rising 50-day average and 7.8 pts ahead of the S&P 500 over 3 months."
          ],
          "data": [
            [
              "Close (10/29)",
              "$635.70 (+4.16%)"
            ],
            [
              "Q3 adj. EPS",
              "$5.31 vs ~$5.15 est."
            ],
            [
              "Distance from 20-day avg",
              "+2.9 ATR"
            ],
            [
              "ATR",
              "1.84% of price"
            ]
          ],
          "watch": "After a 4% jump it's 2.9 ATR above its 20-day average, near the limit, so a pause is possible; in Q1 it fell 4% despite a beat. Skip it if it opens outside $631.02–638.04.",
          "sources": [
            [
              "SEC – Mastercard Form 8-K, Q3 2026 earnings release (Oct 29, 2026)",
              "https://www.sec.gov/Archives/edgar/data/0001141391/000114139126000122/ma09302026-exx991xearnings.htm"
            ],
            [
              "RTTNews – Mastercard Incorporated Q3 profit increases, beats estimates (Oct 29, 2026)",
              "https://www.rttnews.com/3588422/mastercard-incorporated-q3-profit-increases-beats-estimates.aspx"
            ],
            [
              "TheStreet – Stock market today (Oct. 29, 2026): S&P 500 falls after Alphabet and Microsoft issue divergent earnings",
              "https://www.thestreet.com/stock-market-today/stock-market-today-dow-jones-sp-500-nasdaq-updates-oct-29-2026"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 635.7,
            "date": "2026-10-29",
            "researchPrice": 635.7,
            "researchDate": "2026-10-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,876M (min $50M), price $635.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $601.99"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+36.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.84% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.84,
            "sma20": 601.99,
            "sma50": 585.45,
            "sma200": 535.28,
            "rs1m": 14.37,
            "rs3m": 7.84,
            "fromHigh52": -0.91,
            "fromLow52": 36.85,
            "avgValue20": 1876023134,
            "extAtr": 2.88
          }
        },
        {
          "market": "IN",
          "symbol": "TRENT",
          "yahoo": "TRENT.NS",
          "name": "Trent (Westside, Zudio)",
          "sector": "Consumer Services / Retail",
          "currency": "INR",
          "refPrice": 2861.7,
          "refDate": "2026-10-29",
          "buyLow": 2829.55,
          "buyHigh": 2877.8,
          "target": 2954.2,
          "stop": 2793.35,
          "risk": "Medium",
          "thesis": "Trent reported a 23% rise in Q2 profit to ₹464 crore with a 137 bp better operating margin after the close on 29 Oct; today is the first session to trade the results.",
          "reasons": [
            "Q2 FY27 (29 Oct, after market): consolidated net profit up 23% YoY to ₹464 crore (₹377 crore a year ago); operating margin up 137 basis points.",
            "Standalone revenue grew 23% to ₹5,788 crore (faster than Q1's 18.5%), and Zudio passed 1,000 stores (company update, 5 Oct).",
            "Closed at ₹2,861.70 on 29 Oct (−1.79%, pre-results), only 0.3 ATR above its 20-day average (₹2,835.99); 1-month return 8.3 pts ahead of the Nifty 50."
          ],
          "data": [
            [
              "Close (10/29)",
              "₹2,861.70"
            ],
            [
              "Q2 net profit",
              "₹464 cr (+23% YoY)"
            ],
            [
              "1-month vs index",
              "+8.3 pts"
            ],
            [
              "ATR",
              "2.81% of price"
            ]
          ],
          "watch": "Results came after the close, so the stock may gap outside the buy zone; it's still 41% below its 52-week high, and some brokerages stay cautious on valuation. Skip it if it opens outside ₹2,829.55–2,877.80.",
          "sources": [
            [
              "Upstox – Trent Q2 results: net profit rises 23% YoY to ₹464 crore; operating margin improves by 137 basis points (Oct 29, 2026)",
              "https://upstox.com/news/market-news/earnings/trent-q2-results-net-profit-rises-23-yo-y-to-464-crore-operating-margin-improves-by-137-basis-points/article-202651/"
            ],
            [
              "Business Standard – Stock Market Close: Sensex ends 905 pts higher, Nifty 50 at 22,936; Realty top sectoral gainer (Oct 29, 2026)",
              "https://www.business-standard.com/markets/news/stock-market-live-oct-29-nse-bse-sensex-today-nifty-gift-nifty-jpl-share-price-ipo-today-126102900090_1.html"
            ],
            [
              "Angel One – Trent share price gains over 11% as Q2 FY27 revenue jumps 23% to ₹5,788 crore (Oct 2026; background)",
              "https://www.angelone.in/news/stocks/trent-share-price-gains-over-11-as-q2-fy27-revenue-jumps-23-to-5-788-crore"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 2861.7,
            "date": "2026-10-29",
            "researchPrice": 2861.7,
            "researchDate": "2026-10-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹327 cr (min ₹100 cr), price ₹2,861.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2835.99"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+31.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.81% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.81,
            "sma20": 2835.99,
            "sma50": 2828.98,
            "sma200": 2781.35,
            "rs1m": 8.29,
            "rs3m": 0.64,
            "fromHigh52": -41.2,
            "fromLow52": 31.05,
            "avgValue20": 3270261145,
            "extAtr": 0.32
          }
        }
      ],
      "marketSources": [
        [
          "TheStreet – Stock market today (Oct. 29, 2026): S&P 500 falls after Alphabet and Microsoft issue divergent earnings",
          "https://www.thestreet.com/stock-market-today/stock-market-today-dow-jones-sp-500-nasdaq-updates-oct-29-2026"
        ],
        [
          "Yahoo Finance – Stock market today: Dow, S&P 500, Nasdaq slip as Alphabet stock sinks 12% and AI jitters return (Oct 29, 2026)",
          "https://finance.yahoo.com/markets/live/stock-market-today-thursday-october-29-dow-sp-500-nasdaq-alphabet-microsoft-earnings-130305714.html"
        ],
        [
          "Business Standard – Stock Market Close: Sensex ends 905 pts higher, Nifty 50 at 22,936; Realty top sectoral gainer (Oct 29, 2026)",
          "https://www.business-standard.com/markets/news/stock-market-live-oct-29-nse-bse-sensex-today-nifty-gift-nifty-jpl-share-price-ipo-today-126102900090_1.html"
        ]
      ]
    },
    {
      "id": "2026-10-29-daily",
      "horizon": "daily",
      "date": "2026-10-29",
      "horizonDays": 1,
      "expires": "2026-10-29",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7743.98,
          "summary": "Risk-on: the S&P 500 closed at 7,743.98 on 2026-10-28 (+0.28%) after the Fed held rates at 3.75–4% in a 10–2 vote, with two members favouring a hike. One standard pick, HCA Healthcare; Microsoft, ServiceNow, Alphabet and Fortinet reported after the close and are left out until their reactions settle, and the list isn't padded. Learned rule in force: US daily target 1.12 ATR."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 22698.85,
          "summary": "Risk-off: the Nifty 50 closed at 22,698.85 on 2026-10-28 (−0.22%), below its 50- and 200-day averages, with IT shares down sharply. One standard pick, Adani Ports, whose Q2 beat and guidance raise came after the close; no other screen stock had fresh news that passed every check, so the list isn't padded."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "HCA",
          "yahoo": "HCA",
          "name": "HCA Healthcare",
          "sector": "Health Care / Hospitals",
          "currency": "USD",
          "refPrice": 463.22,
          "refDate": "2026-10-28",
          "buyLow": 457.27,
          "buyHigh": 466.2,
          "target": 478.48,
          "stop": 450.57,
          "risk": "Medium",
          "thesis": "HCA beat Q3 estimates on 27 Oct and guided to the upper half of its 2026 range; after a choppy results day the stock rose 2.95% on 28 Oct as analysts raised forecasts, a classic post-earnings drift setup.",
          "reasons": [
            "Q3 2026 (27 Oct): adjusted EPS $7.22 vs about $6.66 expected; revenue $19.85B (+3.6% YoY) vs $19.33B consensus.",
            "Management now expects 2026 results in the upper half of its guidance range, and analysts raised their forecasts after the beat (Benzinga, 28 Oct).",
            "Closed at $463.22 on 28 Oct (+2.95%), 0.7 ATR above its 20-day average ($453.22) and above a rising 50-day average ($434.65); 3-month return +17.0% (12.9 pts ahead of the S&P 500)."
          ],
          "data": [
            [
              "Close (10/28)",
              "$463.22"
            ],
            [
              "Q3 adj. EPS",
              "$7.22 vs ~$6.66 est."
            ],
            [
              "3-month vs index",
              "+12.9 pts"
            ],
            [
              "ATR",
              "3.21% of price"
            ]
          ],
          "watch": "Uninsured-patient growth cut Q3 pre-tax income by about $400M and some analysts see softer 2027 earnings; the stock swung both ways on results day. Skip it if it opens outside $457.27–466.20.",
          "sources": [
            [
              "Yahoo Finance – HCA Healthcare reports Q3 adjusted EPS of $7.22, raises expectations within 2026 guidance range (Oct 27, 2026)",
              "https://finance.yahoo.com/healthcare/articles/hca-healthcare-reports-q3-adjusted-150643418.html"
            ],
            [
              "Benzinga – HCA Healthcare analysts raise their forecasts following better-than-expected Q3 results (Oct 2026)",
              "https://www.benzinga.com/analyst-stock-ratings/price-target/26/10/62654618/hca-healthcare-analysts-raise-their-forecasts-following-better-than-expected-q3-results"
            ],
            [
              "SEC – HCA Healthcare Form 8-K, Q3 2026 earnings release (Oct 27, 2026)",
              "https://www.sec.gov/Archives/edgar/data/0000860730/000119312526432665/hca-ex99_1.htm"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 463.22,
            "date": "2026-10-28",
            "researchPrice": 463.22,
            "researchDate": "2026-10-28",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $574M (min $50M), price $463.22"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $453.22"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+30.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.21% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.21,
            "sma20": 453.22,
            "sma50": 434.65,
            "sma200": 444.42,
            "rs1m": 6.37,
            "rs3m": 12.92,
            "fromHigh52": -16.76,
            "fromLow52": 30.86,
            "avgValue20": 574047041,
            "extAtr": 0.67
          }
        },
        {
          "market": "IN",
          "symbol": "ADANIPORTS",
          "yahoo": "ADANIPORTS.NS",
          "name": "Adani Ports and SEZ",
          "sector": "Services / Ports & logistics",
          "currency": "INR",
          "refPrice": 1761.3,
          "refDate": "2026-10-28",
          "buyLow": 1742.9,
          "buyHigh": 1770.5,
          "target": 1814.15,
          "stop": 1722.25,
          "risk": "Medium",
          "thesis": "Adani Ports reported an 18% jump in Q2 profit and raised its FY27 revenue, EBITDA and capex guidance after the close on 28 Oct; today is the first session to trade the news.",
          "reasons": [
            "Q2 FY27 (28 Oct, after market): net profit up about 18% YoY to ₹3,682 crore; EBITDA up 23% to about ₹6,807 crore, ahead of consensus.",
            "FY27 guidance raised: revenue to ₹44,000–46,000 crore and EBITDA to ₹26,000–27,000 crore (each +₹1,000 crore); international ports EBITDA margin hit a record 47.7%.",
            "Closed at ₹1,761.30 on 28 Oct (+0.39%) on a weak day for the Nifty, just 0.1 ATR above its 20-day average (₹1,756.51) and above a rising 50-day average (₹1,736.29)."
          ],
          "data": [
            [
              "Close (10/28)",
              "₹1,761.30"
            ],
            [
              "Q2 net profit",
              "₹3,682 cr (+18% YoY)"
            ],
            [
              "FY27 EBITDA guide",
              "₹26,000–27,000 cr"
            ],
            [
              "ATR",
              "2.61% of price"
            ]
          ],
          "watch": "Results came after the close, so the stock may gap above the buy zone at the open; don't chase. Adani-group headlines can move it sharply. Skip it if it opens outside ₹1,742.90–1,770.50.",
          "sources": [
            [
              "Business Standard – Adani Ports Q2 profit rises 18% to ₹3,682 crore, raises FY27 guidance (Oct 28, 2026)",
              "https://www.business-standard.com/companies/quarterly-results/adani-ports-q2-profit-rises-18-to-3-682-crore-raises-fy27-guidance-126102801519_1.html"
            ],
            [
              "Upstox – Adani Ports Q2 result: net profit jumps 17% YoY; firm raises revenue, EBITDA guidance for FY27 (Oct 28, 2026)",
              "https://upstox.com/news/market-news/earnings/adani-ports-q2-result-net-profit-jumps-17-yo-y-firm-raises-revenue-ebitda-guidance-for-fy-27/article-202540/"
            ],
            [
              "Angel One – Adani Ports share price in focus after Q2 FY27 earnings results (Oct 2026)",
              "https://www.angelone.in/news/stocks/adani-ports-share-price-in-focus-after-q2-fy27-earnings-results-total-income-up-16-1-yoy"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1761.3,
            "date": "2026-10-28",
            "researchPrice": 1761.3,
            "researchDate": "2026-10-28",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹545 cr (min ₹100 cr), price ₹1,761.3"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1756.51"
            },
            {
              "name": "Relative strength",
              "pass": false,
              "detail": "1-month return vs index -0.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+36.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.61% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.61,
            "sma20": 1756.51,
            "sma50": 1736.29,
            "sma200": 1650.04,
            "rs1m": -0.13,
            "rs3m": 4.43,
            "fromHigh52": -6.86,
            "fromLow52": 36.32,
            "avgValue20": 5445066696,
            "extAtr": 0.1
          }
        }
      ],
      "marketSources": [
        [
          "Motley Fool – Stock market today, Oct. 28: markets edge higher as Fed holds rates steady",
          "https://www.fool.com/coverage/stock-market-today/2026/10/28/stock-market-today-oct-28-markets-edge-higher-as-fed-holds-rates-steady/"
        ],
        [
          "CNN – Fed keeps interest rates unchanged, but two officials dissented in favor of a rate hike (Oct 28, 2026)",
          "https://cnn.com/2026/10/28/business/live-news/federal-reserve-interest-rate-october"
        ],
        [
          "Business Standard – Stock Market Close: Sensex slips 353 pts, Nifty ends near 22,700; FMCG, IT, energy shares decline (Oct 28, 2026)",
          "https://www.business-standard.com/markets/news/stock-market-live-oct-28-nse-bse-sensex-today-nifty-gift-nifty-us-iran-tension-iran-strikes-brent-crude-ipos-jio-listing-jio-share-price-it-stocks-maruti-share-price-q1-result-today-share-market-today-126102800114_1.html"
        ]
      ]
    },
    {
      "id": "2026-10-28-daily",
      "horizon": "daily",
      "date": "2026-10-28",
      "horizonDays": 1,
      "expires": "2026-10-28",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7722.6,
          "summary": "Risk-on: the S&P 500 closed at 7,722.60 on 2026-10-27 (+0.60%), led by AI and chip stocks, with the Fed's rate decision due at 2 PM ET today. This is a Plan B list: no screen stock had a fresh company catalyst within three days that passed every check (Tesla's Barclays upgrade was used yesterday and it hit its target; ServiceNow reports after today's close and is excluded), so three strong leaders within 1 ATR of their 20-day averages are listed. Learned rule in force: US daily target 1.12 ATR."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 22749.75,
          "summary": "Risk-off: the Nifty 50 closed at 22,749.75 on 2026-10-27 (−0.02%), below its 50- and 200-day averages, so at most 3 picks. This is a Plan B list: no screen stock had fresh company news that passed every check (Dr. Reddy's was yesterday's pick, and Laurus Labs' Q2 results are still pending), so three leaders near their 20-day averages are listed, led by pharma, the day's strongest sector."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "SNPS",
          "yahoo": "SNPS",
          "name": "Synopsys",
          "sector": "Information Technology / Chip-design software",
          "currency": "USD",
          "refPrice": 474.42,
          "refDate": "2026-10-27",
          "buyLow": 466.91,
          "buyHigh": 478.18,
          "target": 493.67,
          "stop": 458.46,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "sector",
          "thesis": "Plan B (sector leadership): AI and chip stocks led the market on 27 Oct, and Synopsys, the chip-design software leader, was among the S&P 500's top gainers (+4.4%) while sitting right on its 20-day average.",
          "reasons": [
            "27 Oct: chip and AI stocks rallied for a second day (Broadcom +4%, Nasdaq +1.2%); Synopsys closed at $474.42, up 4.42%.",
            "It's still only 0.1 ATR above its 20-day average ($472.69), 12.1% below its 52-week high, and above a rising 50-day average ($432.75).",
            "A 3-month leader: up 27.0% (21.4 pts ahead of the S&P 500), and 13.1 pts ahead over 1 month."
          ],
          "data": [
            [
              "Close (10/27)",
              "$474.42"
            ],
            [
              "3-month vs index",
              "+21.4 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.1 ATR"
            ],
            [
              "ATR",
              "3.96% of price"
            ]
          ],
          "watch": "Plan B: no stock-specific news; the move rides the AI/chip trade, and the Fed's rate decision lands Wednesday afternoon (2 PM ET). ATR is near the 4% daily limit, so moves can be sharp. Skip it if it opens outside $466.91–478.18.",
          "sources": [
            [
              "CNBC – S&P 500 posts back-to-back winning days as chips rally and oil prices slide (Oct. 27, 2026)",
              "https://www.cnbc.com/2026/10/26/stock-market-today-live-updates.html"
            ],
            [
              "Yahoo Finance – Stock market today (Oct. 27, 2026): Dow, S&P 500, Nasdaq rise as tech gains for second day, chip stocks rally",
              "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-october-27-dow-sp-500-nasdaq-tech-sector-160557664.html"
            ],
            [
              "Trefis – What just happened to Synopsys stock? (Oct 27, 2026)",
              "https://www.trefis.com/stock/snps/articles/620838/what-just-happened-to-synopsys-stock/2026-10-27"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 474.42,
            "date": "2026-10-27",
            "researchPrice": 474.42,
            "researchDate": "2026-10-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,286M (min $50M), price $474.42"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $472.69"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +13.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+30.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.96% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.96,
            "sma20": 472.69,
            "sma50": 432.75,
            "sma200": 444.02,
            "rs1m": 13.09,
            "rs3m": 21.4,
            "fromHigh52": -12.06,
            "fromLow52": 30.86,
            "avgValue20": 1286013935,
            "extAtr": 0.09
          }
        },
        {
          "market": "US",
          "symbol": "NTAP",
          "yahoo": "NTAP",
          "name": "NetApp",
          "sector": "Information Technology / Data storage",
          "currency": "USD",
          "refPrice": 227.58,
          "refDate": "2026-10-27",
          "buyLow": 223.98,
          "buyHigh": 229.38,
          "target": 236.8,
          "stop": 219.93,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (leader near its 20-day average): NetApp is one of the S&P 500's strongest 3-month leaders and is trading just 0.6 ATR above its 20-day average, with no earnings until 1 Dec.",
          "reasons": [
            "3-month return +31.4%, 25.8 pts ahead of the S&P 500; 1-month +11.3% (10.8 pts ahead).",
            "Closed at $227.58 on 27 Oct (+2.48%), 0.6 ATR above its 20-day average ($221.93) and well above a rising 50-day average ($204.19); 5.5% below its 52-week high.",
            "No earnings risk in the window: NetApp's Q2 FY27 results are scheduled for 1 Dec 2026."
          ],
          "data": [
            [
              "Close (10/27)",
              "$227.58"
            ],
            [
              "3-month vs index",
              "+25.8 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.6 ATR"
            ],
            [
              "ATR",
              "3.95% of price"
            ]
          ],
          "watch": "Plan B: there's no fresh company catalyst, so it depends on the tech tape holding up through the Fed decision (2 PM ET). Skip it if it opens outside $223.98–229.38.",
          "sources": [
            [
              "Yahoo Finance – Stock market today (Oct. 27, 2026): Dow, S&P 500, Nasdaq rise as tech gains for second day, chip stocks rally",
              "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-october-27-dow-sp-500-nasdaq-tech-sector-160557664.html"
            ],
            [
              "CNBC – S&P 500 posts back-to-back winning days as chips rally and oil prices slide (Oct. 27, 2026)",
              "https://www.cnbc.com/2026/10/26/stock-market-today-live-updates.html"
            ],
            [
              "NetApp – First Quarter of Fiscal Year 2027 results (lists Q2 FY27 results date: 1 Dec 2026)",
              "https://s21.q4cdn.com/371534297/files/doc_earnings/2027/q1/earnings-result/NetApp_First-Quarter.pdf"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 227.58,
            "date": "2026-10-27",
            "researchPrice": 227.58,
            "researchDate": "2026-10-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $545M (min $50M), price $227.58"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $221.93"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+142.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.95% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.95,
            "sma20": 221.93,
            "sma50": 204.19,
            "sma200": 148.47,
            "rs1m": 10.83,
            "rs3m": 25.81,
            "fromHigh52": -5.52,
            "fromLow52": 142.91,
            "avgValue20": 545249472,
            "extAtr": 0.63
          }
        },
        {
          "market": "US",
          "symbol": "TMO",
          "yahoo": "TMO",
          "name": "Thermo Fisher Scientific",
          "sector": "Health Care / Life Science Tools",
          "currency": "USD",
          "refPrice": 693.02,
          "refDate": "2026-10-27",
          "buyLow": 684.91,
          "buyHigh": 697.08,
          "target": 713.81,
          "stop": 675.78,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (leader near its 20-day average): Thermo Fisher, a 3-month leader that raised its 2026 guidance on 21 Oct, is grinding toward its 52-week high while still within 1 ATR of its 20-day average.",
          "reasons": [
            "Q3 2026 (21 Oct): adjusted EPS $6.68 vs $6.40 expected; 2026 revenue guidance raised to $47.7–48.2B and adjusted EPS to $25.13–25.43.",
            "Closed at $693.02 on 27 Oct (+1.19%), 1.0 ATR above its 20-day average ($673.09), above a rising 50-day average ($649.04), 1.8% below its 52-week high.",
            "3-month return +20.2%, 14.7 pts ahead of the S&P 500."
          ],
          "data": [
            [
              "Close (10/27)",
              "$693.02"
            ],
            [
              "3-month vs index",
              "+14.7 pts"
            ],
            [
              "Distance from 20-day avg",
              "+1.0 ATR"
            ],
            [
              "ATR",
              "2.93% of price"
            ]
          ],
          "watch": "Plan B: it was a Plan B daily pick on 26 Oct (closed +1.6%) and is now at the top of the allowed entry range; the 52-week high ($705.79) is just above the target and may act as resistance. Skip it if it opens outside $684.91–697.08.",
          "sources": [
            [
              "SEC – Thermo Fisher Scientific Form 8-K, Q3 2026 earnings release (Oct 21, 2026)",
              "https://www.sec.gov/Archives/edgar/data/0000097745/000009774526000173/q32026earnings8kex99_1.htm"
            ],
            [
              "Yahoo Finance – Stock market today (Oct. 27, 2026): Dow, S&P 500, Nasdaq rise as tech gains for second day, chip stocks rally",
              "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-october-27-dow-sp-500-nasdaq-tech-sector-160557664.html"
            ],
            [
              "CNBC – S&P 500 posts back-to-back winning days as chips rally and oil prices slide (Oct. 27, 2026)",
              "https://www.cnbc.com/2026/10/26/stock-market-today-live-updates.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 693.02,
            "date": "2026-10-27",
            "researchPrice": 693.02,
            "researchDate": "2026-10-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,650M (min $50M), price $693.02"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $673.09"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +1.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+59.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.93% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.93,
            "sma20": 673.09,
            "sma50": 649.04,
            "sma200": 550.04,
            "rs1m": 1.61,
            "rs3m": 14.66,
            "fromHigh52": -1.81,
            "fromLow52": 59.22,
            "avgValue20": 1649762209,
            "extAtr": 0.98
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories",
          "sector": "Healthcare / Pharma (API)",
          "currency": "INR",
          "refPrice": 9505.5,
          "refDate": "2026-10-27",
          "buyLow": 9406.2,
          "buyHigh": 9555.15,
          "target": 9790.95,
          "stop": 9294.5,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "sector",
          "thesis": "Plan B (sector leadership): pharma was the standout sector on a flat 27 Oct session, and Divi's led it with a 5% gain while still within 1 ATR of its 20-day average.",
          "reasons": [
            "27 Oct: the Nifty Pharma index outperformed (about +1.6%) while the Nifty 50 closed flat at 22,749.75; Divi's closed at ₹9,505.50, up 5.03%.",
            "It's 0.9 ATR above its 20-day average (₹9,270.48), above a rising 50-day average (₹9,185.00), and 2.4% below its 52-week high (₹9,740).",
            "The strongest 3-month leader in the Plan B pool: up 28.2%, 32.5 pts ahead of the Nifty 50."
          ],
          "data": [
            [
              "Close (10/27)",
              "₹9,505.50"
            ],
            [
              "3-month vs index",
              "+32.5 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.9 ATR"
            ],
            [
              "ATR",
              "2.61% of price"
            ]
          ],
          "watch": "Plan B: no company news. Q2 results haven't been dated yet (last year's were on 7 Nov); if a board-meeting date for this week is announced, skip it. After a 5% jump, a pullback is likely. Skip it if it opens outside ₹9,406.20–9,555.15.",
          "sources": [
            [
              "Business Standard – Stock Market Close: Sensex ends flat, Nifty at 22,750; pharma, realty, consumer durables outperform (Oct 27, 2026)",
              "https://www.business-standard.com/markets/news/stock-market-live-october-27-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-jio-ipo-listing-price-126102700086_1.html"
            ],
            [
              "Free Press Journal – Closing bell: Sensex settles at 73,599, Nifty ends below 22,750 as pharma and realty rally fails to lift benchmarks (Oct 27, 2026)",
              "https://www.freepressjournal.in/business/stock-market-closing-bell-sensex-settles-at-73599-and-nifty-ends-below-22750-as-pharma-and-realty-rally-fails-to-lift-benchmarks"
            ],
            [
              "The Hans India – Sensex, Nifty end flat as pharma, realty stocks shine (Oct 27, 2026)",
              "https://www.thehansindia.com/business/sensex-nifty-end-flat-as-pharma-realty-stocks-shine-1136394"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 9505.5,
            "date": "2026-10-27",
            "researchPrice": 9505.5,
            "researchDate": "2026-10-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹540 cr (min ₹100 cr), price ₹9,505.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹9270.48"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+68.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.61% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.61,
            "sma20": 9270.48,
            "sma50": 9185.0,
            "sma200": 7266.17,
            "rs1m": 1.96,
            "rs3m": 32.48,
            "fromHigh52": -2.41,
            "fromLow52": 68.31,
            "avgValue20": 5404661816,
            "extAtr": 0.95
          }
        },
        {
          "market": "IN",
          "symbol": "PERSISTENT",
          "yahoo": "PERSISTENT.NS",
          "name": "Persistent Systems",
          "sector": "Information Technology / IT services",
          "currency": "INR",
          "refPrice": 5832.5,
          "refDate": "2026-10-27",
          "buyLow": 5754.05,
          "buyHigh": 5871.75,
          "target": 6058.05,
          "stop": 5665.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (leader near its 20-day average): Persistent has recovered its post-results drop and held near ₹5,830 even as IT stocks fell on 27 Oct, a sign of relative strength.",
          "reasons": [
            "3-month return +10.7%, 15.9 pts ahead of the Nifty 50; 1-month +10.5% (11.9 pts ahead).",
            "Closed at ₹5,832.50 on 27 Oct (−0.30%) while the IT sector fell; it's 1.0 ATR above its 20-day average (₹5,644.27) and above a rising 50-day average (₹5,584.75).",
            "Earnings risk is gone: Q2 FY27 was reported on 15 Oct (revenue +30% YoY, deal wins $633.5M) and the stock has since recovered the ~6% drop that followed."
          ],
          "data": [
            [
              "Close (10/27)",
              "₹5,832.50"
            ],
            [
              "3-month vs index",
              "+15.9 pts"
            ],
            [
              "Distance from 20-day avg",
              "+1.0 ATR"
            ],
            [
              "ATR",
              "3.36% of price"
            ]
          ],
          "watch": "Plan B: margins missed in Q2 and IT is weak as a sector; it's at the top of the allowed entry range. Skip it if it opens outside ₹5,754.05–5,871.75.",
          "sources": [
            [
              "Business Standard – Stock Market Close: Sensex ends flat, Nifty at 22,750; pharma, realty, consumer durables outperform (Oct 27, 2026)",
              "https://www.business-standard.com/markets/news/stock-market-live-october-27-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-jio-ipo-listing-price-126102700086_1.html"
            ],
            [
              "Free Press Journal – Closing bell: Sensex settles at 73,599, Nifty ends below 22,750 as pharma and realty rally fails to lift benchmarks (Oct 27, 2026)",
              "https://www.freepressjournal.in/business/stock-market-closing-bell-sensex-settles-at-73599-and-nifty-ends-below-22750-as-pharma-and-realty-rally-fails-to-lift-benchmarks"
            ],
            [
              "BusinessToday – Persistent Systems shares: why this stock fell 6% after Q2 results (Oct 16, 2026; background)",
              "https://www.businesstoday.in/markets/stocks/story/persistent-systems-shares-why-this-stock-fell-6-after-q2-results-target-prices-562026-2026-10-16"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 5832.5,
            "date": "2026-10-27",
            "researchPrice": 5832.5,
            "researchDate": "2026-10-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹434 cr (min ₹100 cr), price ₹5,832.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹5644.27"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+37.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.36% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.36,
            "sma20": 5644.27,
            "sma50": 5584.75,
            "sma200": 5330.8,
            "rs1m": 11.89,
            "rs3m": 15.9,
            "fromHigh52": -11.62,
            "fromLow52": 37.41,
            "avgValue20": 4335588106,
            "extAtr": 0.96
          }
        },
        {
          "market": "IN",
          "symbol": "ETERNAL",
          "yahoo": "ETERNAL.NS",
          "name": "Eternal (Zomato, Blinkit)",
          "sector": "Consumer Services / Quick commerce",
          "currency": "INR",
          "refPrice": 331.0,
          "refDate": "2026-10-27",
          "buyLow": 326.9,
          "buyHigh": 333.05,
          "target": 342.85,
          "stop": 322.25,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (leader near its 20-day average): Eternal is a 3-month leader that has climbed back above its 20- and 50-day averages after Blinkit-driven Q2 results, gaining 1.7% on a flat 27 Oct.",
          "reasons": [
            "Q2 FY27 (21 Oct): profit +92% YoY to ₹125 crore, revenue +78%; Blinkit's net order value rose 79.3% to ₹20,940 crore.",
            "Closed at ₹331.00 on 27 Oct (+1.67%), 0.9 ATR above its 20-day average (₹321.59) and above a rising 50-day average (₹324.27); 4.5% below its 52-week high.",
            "3-month return +11.9%, 16.2 pts ahead of the Nifty 50, while smallcaps and midcaps outperformed on 27 Oct."
          ],
          "data": [
            [
              "Close (10/27)",
              "₹331.00"
            ],
            [
              "3-month vs index",
              "+16.2 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.9 ATR"
            ],
            [
              "ATR",
              "3.11% of price"
            ]
          ],
          "watch": "Plan B: profit missed estimates and Macquarie stays cautious on valuation; quick-commerce competition is intense. Skip it if it opens outside ₹326.90–333.05.",
          "sources": [
            [
              "Business Standard – Stock Market Close: Sensex ends flat, Nifty at 22,750; pharma, realty, consumer durables outperform (Oct 27, 2026)",
              "https://www.business-standard.com/markets/news/stock-market-live-october-27-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-jio-ipo-listing-price-126102700086_1.html"
            ],
            [
              "Kotak Neo – Eternal share price rises 2% after Q2 results; Blinkit NOV jumps 79% (Oct 22, 2026)",
              "https://www.kotakneo.com/news/stocks/why-is-eternal-share-price-rising-today/"
            ],
            [
              "Inc42 – Eternal's Q2 profit surges 92% YoY to ₹125 Cr (Oct 2026)",
              "https://inc42.com/buzz/eternals-q2-profit-surges-92-yoy-to-₹125-cr/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 331.0,
            "date": "2026-10-27",
            "researchPrice": 331.0,
            "researchDate": "2026-10-27",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹891 cr (min ₹100 cr), price ₹331.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹321.59"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +1.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+55.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.11% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.11,
            "sma20": 321.59,
            "sma50": 324.27,
            "sma200": 279.69,
            "rs1m": 1.62,
            "rs3m": 16.15,
            "fromHigh52": -4.47,
            "fromLow52": 55.69,
            "avgValue20": 8914991798,
            "extAtr": 0.91
          }
        }
      ],
      "marketSources": [
        [
          "Yahoo Finance – Stock market today (Oct. 27, 2026): Dow, S&P 500, Nasdaq rise as tech gains for second day, chip stocks rally",
          "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-october-27-dow-sp-500-nasdaq-tech-sector-160557664.html"
        ],
        [
          "CNBC – S&P 500 posts back-to-back winning days as chips rally and oil prices slide (Oct. 27, 2026)",
          "https://www.cnbc.com/2026/10/26/stock-market-today-live-updates.html"
        ],
        [
          "Business Standard – Stock Market Close: Sensex ends flat, Nifty at 22,750; pharma, realty, consumer durables outperform (Oct 27, 2026)",
          "https://www.business-standard.com/markets/news/stock-market-live-october-27-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-jio-ipo-listing-price-126102700086_1.html"
        ]
      ]
    },
    {
      "id": "2026-10-27-daily",
      "horizon": "daily",
      "date": "2026-10-27",
      "horizonDays": 1,
      "expires": "2026-10-27",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7676.77,
          "summary": "Neutral: the S&P 500 closed at 7,676.77 on 2026-10-26 (+0.70%). One standard pick, Tesla, after Barclays upgraded it to Overweight on 26 Oct; Lockheed Martin (+5%) is too stretched, CACI is outside the data universe, and stocks reporting just before or during today's session (HCA, American Tower, Brown & Brown and others) are excluded, so the list isn't padded. Learned rule in force: US daily target 1.12 ATR."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 22753.2,
          "summary": "Risk-off: the Nifty 50 closed at 22,753.20 on 2026-10-26 (+0.68%), still below its 50- and 200-day averages. One standard pick, Dr. Reddy's, after brokerage upgrades on 26 Oct; Coforge and Kotak Bank are already in this week's weekly list, and other 26 Oct reporters (ITC Hotels, Indian Overseas Bank, Bank of Maharashtra) are outside the universe or fail the daily checks, so the list isn't padded."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "TSLA",
          "yahoo": "TSLA",
          "name": "Tesla",
          "sector": "Consumer Discretionary / Automobiles",
          "currency": "USD",
          "refPrice": 391.62,
          "refDate": "2026-10-26",
          "buyLow": 386.23,
          "buyHigh": 394.31,
          "target": 405.42,
          "stop": 380.17,
          "risk": "Medium",
          "thesis": "Barclays upgraded Tesla to Overweight from Equal Weight on 26 Oct and raised its target to $450, citing a possible SpaceX combination, and the stock jumped 5.21%; analyst-upgrade drift favours follow-through.",
          "reasons": [
            "On 26 Oct 2026 Barclays' Dan Levy raised Tesla to Overweight and lifted the target to $450 from $370, about 15% above the close.",
            "The note cites a possible Tesla–SpaceX combination (both have formed committees to study it), Full Self-Driving adoption and energy-storage demand it says is nearly sold out for 2027.",
            "The stock closed up 5.21% at $391.62 while the S&P 500 rose 0.70%; it is 24 pts ahead of the index over three months and 1.5 ATR above its 20-day average ($371.58)."
          ],
          "data": [
            [
              "Close (10/26)",
              "$391.62"
            ],
            [
              "1-month vs index",
              "+6.1 pts"
            ],
            [
              "Distance from 20-day avg",
              "+1.5 ATR"
            ],
            [
              "ATR",
              "3.44% of price"
            ]
          ],
          "watch": "The bull case leans on a merger that isn't agreed; any denial or delay could reverse the move, and Tesla is a high-volatility stock. Skip it if it opens outside $386.23–394.31.",
          "sources": [
            [
              "CNBC – Barclays upgrades Tesla on potential SpaceX merger (Oct 26, 2026)",
              "https://www.cnbc.com/2026/10/26/tesla-spacex-merger-barclays.html"
            ],
            [
              "Yahoo Finance – Tesla rises 6% as Barclays upgrade cites SpaceX merger potential (Oct 26, 2026)",
              "https://finance.yahoo.com/markets/stocks/articles/tesla-rises-6-barclays-upgrade-135853310.html"
            ],
            [
              "Benzinga – This Tesla analyst turns bullish; here are top 5 upgrades for Monday (Oct 26, 2026)",
              "https://benzinga.com/analyst-stock-ratings/upgrades/26/10/62588551/this-tesla-analyst-turns-bullish-here-are-top-5-upgrades-for-monday"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 391.62,
            "date": "2026-10-26",
            "researchPrice": 391.62,
            "researchDate": "2026-10-26",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $13,725M (min $50M), price $391.62"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $371.58"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+31.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.44% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.44,
            "sma20": 371.58,
            "sma50": 364.76,
            "sma200": 386.13,
            "rs1m": 6.1,
            "rs3m": 24.04,
            "fromHigh52": -21.49,
            "fromLow52": 31.69,
            "avgValue20": 13725406454,
            "extAtr": 1.49
          }
        },
        {
          "market": "IN",
          "symbol": "DRREDDY",
          "yahoo": "DRREDDY.NS",
          "name": "Dr. Reddy's Laboratories",
          "sector": "Healthcare / Pharmaceuticals",
          "currency": "INR",
          "refPrice": 1310.9,
          "refDate": "2026-10-26",
          "buyLow": 1298.15,
          "buyHigh": 1317.25,
          "target": 1347.55,
          "stop": 1283.8,
          "risk": "Medium",
          "thesis": "Brokerages upgraded Dr. Reddy's on 26 Oct after Q2 profit doubled quarter on quarter, and the stock jumped 6.62%; upgrade drift favours follow-through.",
          "reasons": [
            "On 26 Oct 2026 Jefferies upgraded the stock to Hold from Underperform and Systematix to Buy from Hold; Citi raised its target.",
            "Q2 FY27 (23 Oct): profit of ₹925 crore was down 36% year on year on lower lenalidomide sales but up 109% from Q1, with revenue up 7.4% sequentially and gross margin steady at 52.1%.",
            "The stock closed up 6.62% at ₹1,310.90 while the Nifty rose 0.68%; it is 11.2 pts ahead of the Nifty over a month and 2.7 ATR above its 20-day average (₹1,225.43)."
          ],
          "data": [
            [
              "Close (10/26)",
              "₹1,310.90"
            ],
            [
              "1-month vs index",
              "+11.2 pts"
            ],
            [
              "Distance from 20-day avg",
              "+2.7 ATR"
            ],
            [
              "ATR",
              "2.43% of price"
            ]
          ],
          "watch": "Year-on-year profit still fell 36%, Goldman Sachs kept Sell and Nomura cut its target; after a 6.6% jump the stock is near the stretch limit. Skip it if it opens outside ₹1,298.15–1,317.25.",
          "sources": [
            [
              "Business Standard – Dr Reddy's share price spurts post Q2 earnings; analysts upgrade rating (Oct 26, 2026)",
              "https://www.business-standard.com/amp/markets/news/dr-reddy-s-share-price-spurts-4-post-q2-earnings-analysts-upgrade-rating-126102600209_1.html"
            ],
            [
              "BusinessToday – Dr Reddy's Labs share price: PAT falls 36% in Q2; should you buy, sell or hold? (Oct 26, 2026)",
              "https://www.businesstoday.in/markets/trending-stocks/story/dr-reddys-labs-share-price-pat-falls-36-in-q2-should-you-buy-sell-or-hold-check-targets-563703-2026-10-26"
            ],
            [
              "TradingView (Moneycontrol) – Dr Reddy's shares jump despite 36% Q2 profit fall: what Nomura, Citi and others say (Oct 26, 2026)",
              "https://www.tradingview.com/news/moneycontrol:7b352ee41094b:0-dr-reddy-s-shares-jump-despite-36-q2-profit-fall-buy-sell-or-hold-what-nomura-citi-and-others-say/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1310.9,
            "date": "2026-10-26",
            "researchPrice": 1310.9,
            "researchDate": "2026-10-26",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹321 cr (min ₹100 cr), price ₹1,310.9"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1225.43"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+19.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.43% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.43,
            "sma20": 1225.43,
            "sma50": 1194.66,
            "sma200": 1243.63,
            "rs1m": 11.19,
            "rs3m": 18.09,
            "fromHigh52": -7.35,
            "fromLow52": 19.06,
            "avgValue20": 3205637064,
            "extAtr": 2.68
          }
        }
      ],
      "marketSources": [
        [
          "CNBC – Barclays upgrades Tesla on potential SpaceX merger (Oct 26, 2026)",
          "https://www.cnbc.com/2026/10/26/tesla-spacex-merger-barclays.html"
        ],
        [
          "Business Standard – Dr Reddy's share price spurts post Q2 earnings; analysts upgrade rating (Oct 26, 2026)",
          "https://www.business-standard.com/amp/markets/news/dr-reddy-s-share-price-spurts-4-post-q2-earnings-analysts-upgrade-rating-126102600209_1.html"
        ],
        [
          "Yahoo Finance – Tesla rises 6% as Barclays upgrade cites SpaceX merger potential (Oct 26, 2026)",
          "https://finance.yahoo.com/markets/stocks/articles/tesla-rises-6-barclays-upgrade-135853310.html"
        ]
      ]
    },
    {
      "id": "2026-10-26-daily",
      "horizon": "daily",
      "date": "2026-10-26",
      "horizonDays": 1,
      "expires": "2026-10-26",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7623.68,
          "summary": "Neutral: the S&P 500 closed at 7,623.68 on 2026-10-23 (−0.52%), with WTI crude near $117. This is a Plan B list: no screen stock had a fresh catalyst within three days that passed every check (Crown Castle and CrowdStrike jumped but are too stretched or too volatile, and American Tower's SpaceX news is four days old and it reports on 27 Oct), so three strong leaders near their 20-day averages are listed instead. Stocks reporting before or during today's session (Verizon, Cadence, Electronic Arts and others) are excluded. Learned rule in force: US daily target 1.12 ATR."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 22600.0,
          "summary": "Risk-off: the Nifty 50 closed at 22,600.00 on 2026-10-23 (−0.39%), below its 50- and 200-day averages. One standard pick, Kotak Mahindra Bank, whose Saturday Q2 results get their first trading session today; IDFC First and AU Small Finance Bank also reported but fail the daily checks, and Infosys cut its guidance, so the list isn't padded."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "TMO",
          "yahoo": "TMO",
          "name": "Thermo Fisher Scientific",
          "sector": "Health Care / Life Science Tools",
          "currency": "USD",
          "refPrice": 673.82,
          "refDate": "2026-10-23",
          "buyLow": 665.6,
          "buyHigh": 677.93,
          "target": 694.89,
          "stop": 656.35,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "older-catalyst",
          "thesis": "Plan B (catalyst from 4–5 days ago): Thermo Fisher beat Q3 estimates on 21 Oct and Stifel and Barclays lifted targets to $775 on 22 Oct, yet the stock has pulled back to its 20-day average.",
          "reasons": [
            "Q3 2026 (21 Oct): EPS of $6.68 topped the $6.40 consensus; on 22 Oct Stifel raised its target to $775 from $650 (Buy) and Barclays to $775 from $750 (Overweight).",
            "After swinging on results day, the stock closed at $673.82 on 23 Oct, just 0.1 ATR above its 20-day average ($672.10) and above a rising 50-day average ($644.96).",
            "It's a 3-month leader, up 20.4% (17.6 pts ahead of the S&P 500), 4.5% below its 52-week high."
          ],
          "data": [
            [
              "Close (10/23)",
              "$673.82"
            ],
            [
              "3-month vs index",
              "+17.6 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.1 ATR"
            ],
            [
              "ATR",
              "3.05% of price"
            ]
          ],
          "watch": "Plan B: the catalyst is four to five days old and the stock hasn't followed through yet; it hit its stop as a weekly pick on 21 Oct. Skip it if it opens outside $665.60–677.93.",
          "sources": [
            [
              "MarketBeat – Thermo Fisher Scientific (NYSE:TMO) price target raised to $775.00 (Oct 22, 2026)",
              "https://www.marketbeat.com/instant-alerts/analyst-thermo-fisher-scientific-nyse-tmo-price-target-raised-to-77500-2026-10-22/"
            ],
            [
              "GuruFocus – TMO maintained by Stifel, price target raised to $775 (Oct 2026)",
              "https://www.gurufocus.com/news/9136746/tmo-maintains-by-stifel-price-target-raised-to-775"
            ],
            [
              "TheStreet – Stock market today (Oct. 23, 2026): Nasdaq falls following tech sell-off",
              "https://www.thestreet.com/stock-market-today/stock-market-today-dow-jones-sp-500-nasdaq-updates-oct-23-2026"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 673.82,
            "date": "2026-10-23",
            "researchPrice": 673.82,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,647M (min $50M), price $673.82"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $672.1"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+54.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.05% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.05,
            "sma20": 672.1,
            "sma50": 644.96,
            "sma200": 549.28,
            "rs1m": 0.37,
            "rs3m": 17.59,
            "fromHigh52": -4.53,
            "fromLow52": 54.81,
            "avgValue20": 1647180831,
            "extAtr": 0.08
          }
        },
        {
          "market": "US",
          "symbol": "MPC",
          "yahoo": "MPC",
          "name": "Marathon Petroleum",
          "sector": "Energy / Refining",
          "currency": "USD",
          "refPrice": 457.22,
          "refDate": "2026-10-23",
          "buyLow": 450.65,
          "buyHigh": 460.51,
          "target": 474.07,
          "stop": 443.25,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (leader on a pullback): Marathon Petroleum is up 46% in three months with a rising 50-day average and has eased to 0.6 ATR above its 20-day average.",
          "reasons": [
            "Relative strength: up 46.4% in three months, 43.5 pts ahead of the S&P 500, and 7.4% below its 52-week high of $493.98.",
            "Setup: it closed at $457.22 (−0.45%) on 23 Oct, 0.6 ATR above its 20-day average ($447.74) and well above a rising 50-day average ($409.30).",
            "Backdrop: energy led the market on 23 Oct as WTI crude jumped to about $117, its highest since April."
          ],
          "data": [
            [
              "Close (10/23)",
              "$457.22"
            ],
            [
              "3-month vs index",
              "+43.5 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.6 ATR"
            ],
            [
              "ATR",
              "3.59% of price"
            ]
          ],
          "watch": "Plan B: no company catalyst; a crude spike can squeeze refining margins (MPC slipped while producers rallied on 23 Oct), and oil prices are volatile. Skip it if it opens outside $450.65–460.51.",
          "sources": [
            [
              "Yahoo Finance – Stock market midday, Oct. 23: energy surges on oil price spike, cybersecurity stocks gain",
              "https://finance.yahoo.com/markets/stocks/articles/stock-market-midday-oct-23-163938103.html"
            ],
            [
              "CNBC – Stocks making the biggest moves midday: Chevron, CrowdStrike, American Express, SK Hynix & more (Oct 23, 2026)",
              "https://www.cnbc.com/2026/10/23/stocks-making-the-biggest-moves-midday-cvx-crwd-axp-skhy-t.html"
            ],
            [
              "TheStreet – Stock market today (Oct. 23, 2026): Nasdaq falls following tech sell-off",
              "https://www.thestreet.com/stock-market-today/stock-market-today-dow-jones-sp-500-nasdaq-updates-oct-23-2026"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 457.22,
            "date": "2026-10-23",
            "researchPrice": 457.22,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $885M (min $50M), price $457.22"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $447.74"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +18.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+182.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.59% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.59,
            "sma20": 447.74,
            "sma50": 409.3,
            "sma200": 283.79,
            "rs1m": 17.99,
            "rs3m": 43.54,
            "fromHigh52": -7.44,
            "fromLow52": 182.36,
            "avgValue20": 885058366,
            "extAtr": 0.58
          }
        },
        {
          "market": "US",
          "symbol": "A",
          "yahoo": "A",
          "name": "Agilent Technologies",
          "sector": "Health Care / Life Science Tools",
          "currency": "USD",
          "refPrice": 173.07,
          "refDate": "2026-10-23",
          "buyLow": 171.06,
          "buyHigh": 174.07,
          "target": 178.21,
          "stop": 168.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (leader on a pullback): Agilent is up 25.5% in three months with a rising 50-day average and has pulled back to 0.2 ATR above its 20-day average.",
          "reasons": [
            "Relative strength: up 25.5% in three months, 22.7 pts ahead of the S&P 500, and 3.4% below its 52-week high of $179.10.",
            "Setup: it closed at $173.07 (−0.47%) on 23 Oct, 0.2 ATR above its 20-day average ($171.92) and above a rising 50-day average ($161.41).",
            "Backdrop: life-science tools peers Danaher and Thermo Fisher both beat estimates last week; Agilent's own results aren't due until late November."
          ],
          "data": [
            [
              "Close (10/23)",
              "$173.07"
            ],
            [
              "3-month vs index",
              "+22.7 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.2 ATR"
            ],
            [
              "ATR",
              "2.9% of price"
            ]
          ],
          "watch": "Plan B: no company-specific catalyst, and the Nasdaq-led sell-off could keep weighing on growth stocks. Skip it if it opens outside $171.06–174.07.",
          "sources": [
            [
              "TheStreet – Stock market today (Oct. 23, 2026): Nasdaq falls following tech sell-off",
              "https://www.thestreet.com/stock-market-today/stock-market-today-dow-jones-sp-500-nasdaq-updates-oct-23-2026"
            ],
            [
              "Yahoo Finance – Stock market midday, Oct. 23: energy surges on oil price spike, cybersecurity stocks gain",
              "https://finance.yahoo.com/markets/stocks/articles/stock-market-midday-oct-23-163938103.html"
            ],
            [
              "MarketBeat – Thermo Fisher Scientific (NYSE:TMO) price target raised to $775.00 (Oct 22, 2026)",
              "https://www.marketbeat.com/instant-alerts/analyst-thermo-fisher-scientific-nyse-tmo-price-target-raised-to-77500-2026-10-22/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 173.07,
            "date": "2026-10-23",
            "researchPrice": 173.07,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $374M (min $50M), price $173.07"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $171.92"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +1.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+59.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.9% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.9,
            "sma20": 171.92,
            "sma50": 161.41,
            "sma200": 135.28,
            "rs1m": 1.17,
            "rs3m": 22.67,
            "fromHigh52": -3.37,
            "fromLow52": 59.73,
            "avgValue20": 374418453,
            "extAtr": 0.23
          }
        },
        {
          "market": "IN",
          "symbol": "KOTAKBANK",
          "yahoo": "KOTAKBANK.NS",
          "name": "Kotak Mahindra Bank",
          "sector": "Financial Services / Private Bank",
          "currency": "INR",
          "refPrice": 430.5,
          "refDate": "2026-10-23",
          "buyLow": 426.7,
          "buyHigh": 432.4,
          "target": 441.45,
          "stop": 422.4,
          "risk": "Medium",
          "thesis": "Kotak Mahindra Bank reported a 26% rise in consolidated Q2 profit with NII ahead of estimates on Saturday 24 Oct, and today is the first session to react.",
          "reasons": [
            "Q2 FY27 (24 Oct 2026): consolidated net profit rose 26% to ₹5,645 crore and standalone profit about 29% to ₹4,212 crore; net interest income of about ₹8,459 crore (+16%) beat estimates.",
            "Gross NPA improved to 1.04% and net NPA to 0.24%, and deposits rose 23% to ₹6,51,491 crore.",
            "The stock closed at ₹430.50 on 23 Oct, 7.5 pts ahead of the Nifty over a month and only 0.2 ATR above its 20-day average (₹428.96), so there's room for a results-day move."
          ],
          "data": [
            [
              "Close (10/23)",
              "₹430.50"
            ],
            [
              "1-month vs index",
              "+7.5 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.2 ATR"
            ],
            [
              "ATR",
              "2.22% of price"
            ]
          ],
          "watch": "The net interest margin fell to 4.31% from 4.53% and the CASA ratio slipped to 38.2%, which could cap the reaction; it's also in this week's weekly list, so this is the one-session view of the same results. Skip it if it opens outside ₹426.70–432.40.",
          "sources": [
            [
              "Business Standard – Kotak Mahindra Bank's Q2 consolidated net profit rises 26% to ₹5,645 crore (Oct 24, 2026)",
              "https://www.business-standard.com/companies/quarterly-results/kotak-mahindra-bank-q2-fy27-profit-nii-fcnr-deposits-asset-quality-126102400637_1.html"
            ],
            [
              "Zee Business – Kotak Mahindra Bank Q2 results: PAT rises 29.5% to Rs 4,212 crore, asset quality improves (Oct 24, 2026)",
              "https://www.zeebiz.com/companies/news-kotak-mahindra-bank-q2fy27-results-highlights-key-takeaways-for-share-market-investors-404481"
            ],
            [
              "NewsBytes – Kotak Mahindra Bank's Q2 FY27 profit jumps 26% to ₹5,645cr (Oct 24, 2026)",
              "https://www.newsbytesapp.com/news/business/kotak-mahindra-bank-s-q2-fy27-results-are-now-out/story"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 430.5,
            "date": "2026-10-23",
            "researchPrice": 430.5,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹1,121 cr (min ₹100 cr), price ₹430.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹428.96"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+24.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.22% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.66 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.22,
            "sma20": 428.96,
            "sma50": 417.81,
            "sma200": 400.29,
            "rs1m": 7.45,
            "rs3m": 17.62,
            "fromHigh52": -5.01,
            "fromLow52": 24.6,
            "avgValue20": 11205136050,
            "extAtr": 0.16
          }
        }
      ],
      "marketSources": [
        [
          "CNBC – Stocks making the biggest moves midday: Chevron, CrowdStrike, American Express, SK Hynix & more (Oct 23, 2026)",
          "https://www.cnbc.com/2026/10/23/stocks-making-the-biggest-moves-midday-cvx-crwd-axp-skhy-t.html"
        ],
        [
          "Yahoo Finance – Stock market midday, Oct. 23: energy surges on oil price spike, cybersecurity stocks gain",
          "https://finance.yahoo.com/markets/stocks/articles/stock-market-midday-oct-23-163938103.html"
        ],
        [
          "Business Standard – Kotak Mahindra Bank's Q2 consolidated net profit rises 26% to ₹5,645 crore (Oct 24, 2026)",
          "https://www.business-standard.com/companies/quarterly-results/kotak-mahindra-bank-q2-fy27-profit-nii-fcnr-deposits-asset-quality-126102400637_1.html"
        ]
      ]
    },
    {
      "id": "2026-10-26-weekly",
      "horizon": "weekly",
      "date": "2026-10-26",
      "horizonDays": 7,
      "expires": "2026-11-02",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7623.68,
          "summary": "Neutral: the S&P 500 closed at 7,623.68 on 2026-10-23, down 0.5% on the week after a tech sell-off. Two picks, both health-care companies that beat and raised or strengthened their outlooks in the last week (Danaher, Intuitive Surgical); a busy earnings week follows (ServiceNow on 28 Oct, Amazon on 29 Oct and others), and none of those binary reports is in this list."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 22600.0,
          "summary": "Risk-off: the Nifty 50 closed at 22,600.00 on 2026-10-23, below its 50- and 200-day averages, with Brent crude above $110. Three picks (the risk-off maximum) on results from the last week: Kotak Mahindra Bank (24 Oct), Indian Hotels (21 Oct) and Coforge (23 Oct); Laurus Labs is left out because it reports inside the window, and Dr. Reddy's and Infosys disappointed."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "DHR",
          "yahoo": "DHR",
          "name": "Danaher",
          "sector": "Health Care / Life Science Tools",
          "currency": "USD",
          "refPrice": 230.5,
          "refDate": "2026-10-23",
          "buyLow": 227.04,
          "buyHigh": 232.23,
          "target": 245.21,
          "stop": 220.98,
          "risk": "Medium",
          "thesis": "Danaher beat Q3 estimates and raised its 2026 EPS guidance on 21 Oct as core growth accelerated, and the stock has held above its 20- and 50-day averages since.",
          "reasons": [
            "Q3 2026 (21 Oct): adjusted EPS rose 11.5% to $2.11 against a $1.92 estimate on sales of about $6.6 billion (+8.5%); core growth excluding respiratory products accelerated to 5.5% from 4.5% in Q2.",
            "Full-year adjusted EPS guidance was raised to $8.57–$8.62 from $8.45–$8.60, in the first report under new CEO Julie Sawyer Montgomery.",
            "The stock is up 17.3% in three months (14.5 pts ahead of the S&P 500), above a rising 50-day average ($216.13) and 5.1% below its 52-week high; it closed at $230.50 on 23 Oct."
          ],
          "data": [
            [
              "Close (10/23)",
              "$230.50"
            ],
            [
              "3-month vs index",
              "+14.5 pts"
            ],
            [
              "Distance from 20-day avg",
              "+1.0 ATR"
            ],
            [
              "ATR",
              "3.0% of price"
            ]
          ],
          "watch": "Respiratory revenue (about $350 million) remains a drag, and it gave back part of its results-day jump on 22 Oct; a weak tech-led market could weigh on it. No earnings inside the window. Skip it if it opens outside $227.04–232.23.",
          "sources": [
            [
              "Danaher Investor Relations – Danaher reports third quarter 2026 results (Oct 21, 2026)",
              "https://investors.danaher.com/2026-10-21-Danaher-Reports-Third-Quarter-2026-Results"
            ],
            [
              "Yahoo Finance – Danaher Corp (DHR) Q3 2026 earnings call highlights: core growth accelerates (Oct 21, 2026)",
              "https://finance.yahoo.com/healthcare/articles/danaher-corp-dhr-q3-2026-190147113.html"
            ],
            [
              "Investing.com – Earnings call transcript: Danaher tops Q3 2026 estimates but shares fall premarket (Oct 21, 2026)",
              "https://www.investing.com/news/transcripts/earnings-call-transcript-danaher-tops-q3-2026-estimates-but-shares-fall-premarket-93CH-4963206"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 230.5,
            "date": "2026-10-23",
            "researchPrice": 230.5,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,095M (min $50M), price $230.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $216.13, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +14.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+43.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.0% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.80 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.0,
            "sma20": 223.27,
            "sma50": 216.13,
            "sma200": 201.2,
            "rs1m": 4.05,
            "rs3m": 14.46,
            "fromHigh52": -5.07,
            "fromLow52": 43.23,
            "avgValue20": 1094670588,
            "extAtr": 1.04
          }
        },
        {
          "market": "US",
          "symbol": "ISRG",
          "yahoo": "ISRG",
          "name": "Intuitive Surgical",
          "sector": "Health Care / Medical Devices",
          "currency": "USD",
          "refPrice": 452.29,
          "refDate": "2026-10-23",
          "buyLow": 445.68,
          "buyHigh": 455.6,
          "target": 480.39,
          "stop": 434.11,
          "risk": "Medium",
          "thesis": "Intuitive Surgical's Q3 (20 Oct) showed 15% procedure growth and 546 da Vinci placements; after an initial dip the stock rallied to $452 by 23 Oct, above a rising 50-day average.",
          "reasons": [
            "Q3 2026 (20 Oct): revenue rose 22% to $3.05 billion, worldwide procedures grew about 15% (Ion up about 31%) and da Vinci placements rose to 546 from 427 a year earlier.",
            "Management narrowed full-year da Vinci procedure growth guidance to 14–15% (from 13.5–15.5%) and expects to land near the midpoint.",
            "The stock fell 2.3% on 21 Oct, then rose for two straight sessions to $452.29 on 23 Oct; it is up 26.8% in three months (23.9 pts ahead of the S&P 500)."
          ],
          "data": [
            [
              "Close (10/23)",
              "$452.29"
            ],
            [
              "3-month vs index",
              "+23.9 pts"
            ],
            [
              "Distance from 20-day avg",
              "+2.4 ATR"
            ],
            [
              "ATR",
              "2.92% of price"
            ]
          ],
          "watch": "Q3 included a $450 million antitrust settlement charge, and instrument revenue per procedure is expected to fall 3–5% as price cuts take effect; it's 2.4 ATR above its 20-day average after a quick rebound. No earnings inside the window. Skip it if it opens outside $445.68–455.60.",
          "sources": [
            [
              "SEC EDGAR – Intuitive Surgical Form 8-K Exhibit 99.1: third-quarter 2026 earnings release (Oct 20, 2026)",
              "https://www.sec.gov/Archives/edgar/data/0001035267/000103526726000067/q326ex-991earningsrelease.htm"
            ],
            [
              "Intuitive Investor Relations – Intuitive announces third quarter earnings (Oct 20, 2026)",
              "https://isrg.intuitive.com/news-releases/news-release-details/intuitive-announces-third-quarter-earnings-6/"
            ],
            [
              "Yahoo Finance – What Intuitive Surgical (ISRG) said on its Q3 earnings call (Oct 2026)",
              "https://finance.yahoo.com/healthcare/articles/intuitive-surgical-isrg-said-q3-000258365.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 452.29,
            "date": "2026-10-23",
            "researchPrice": 452.29,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $962M (min $50M), price $452.29"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $396.06, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +23.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+37.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.92% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.80 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.92,
            "sma20": 420.59,
            "sma50": 396.06,
            "sma200": 436.21,
            "rs1m": 14.25,
            "rs3m": 23.91,
            "fromHigh52": -25.1,
            "fromLow52": 37.65,
            "avgValue20": 962047415,
            "extAtr": 2.4
          }
        },
        {
          "market": "IN",
          "symbol": "KOTAKBANK",
          "yahoo": "KOTAKBANK.NS",
          "name": "Kotak Mahindra Bank",
          "sector": "Financial Services / Private Bank",
          "currency": "INR",
          "refPrice": 430.5,
          "refDate": "2026-10-23",
          "buyLow": 425.75,
          "buyHigh": 432.9,
          "target": 450.75,
          "stop": 417.4,
          "risk": "Medium",
          "thesis": "Kotak Mahindra Bank's Q2 FY27 (24 Oct) showed 26% consolidated profit growth, NII ahead of estimates and better asset quality, and this week is the first chance for the market to price it in.",
          "reasons": [
            "Q2 FY27 (24 Oct 2026): consolidated net profit rose 26% to ₹5,645 crore and standalone profit about 29% to ₹4,212 crore; net interest income of about ₹8,459 crore (+16%) beat estimates.",
            "Gross NPA improved to 1.04% and net NPA to 0.24%, and total deposits rose 23% to ₹6,51,491 crore.",
            "The stock closed at ₹430.50 on 23 Oct, 17.6 pts ahead of the Nifty over three months, above a rising 50-day average (₹417.81) and just 0.2 ATR above its 20-day average."
          ],
          "data": [
            [
              "Close (10/23)",
              "₹430.50"
            ],
            [
              "3-month vs index",
              "+17.6 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.2 ATR"
            ],
            [
              "ATR",
              "2.22% of price"
            ]
          ],
          "watch": "The net interest margin fell to 4.31% from 4.53% in Q1 on costly FCNR(B) deposits, and the CASA ratio slipped to 38.2%; the Nifty is risk-off. No earnings inside the window. Skip it if it opens outside ₹425.75–432.90.",
          "sources": [
            [
              "Business Standard – Kotak Mahindra Bank's Q2 consolidated net profit rises 26% to ₹5,645 crore (Oct 24, 2026)",
              "https://www.business-standard.com/companies/quarterly-results/kotak-mahindra-bank-q2-fy27-profit-nii-fcnr-deposits-asset-quality-126102400637_1.html"
            ],
            [
              "Zee Business – Kotak Mahindra Bank Q2 results: PAT rises 29.5% to Rs 4,212 crore, asset quality improves (Oct 24, 2026)",
              "https://www.zeebiz.com/companies/news-kotak-mahindra-bank-q2fy27-results-highlights-key-takeaways-for-share-market-investors-404481"
            ],
            [
              "NewsBytes – Kotak Mahindra Bank's Q2 FY27 profit jumps 26% to ₹5,645cr (Oct 24, 2026)",
              "https://www.newsbytesapp.com/news/business/kotak-mahindra-bank-s-q2-fy27-results-are-now-out/story"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 430.5,
            "date": "2026-10-23",
            "researchPrice": 430.5,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹1,121 cr (min ₹100 cr), price ₹430.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg ₹417.81, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +17.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+24.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.22% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.80 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.22,
            "sma20": 428.96,
            "sma50": 417.81,
            "sma200": 400.29,
            "rs1m": 7.45,
            "rs3m": 17.62,
            "fromHigh52": -5.01,
            "fromLow52": 24.6,
            "avgValue20": 11205136050,
            "extAtr": 0.16
          }
        },
        {
          "market": "IN",
          "symbol": "INDHOTEL",
          "yahoo": "INDHOTEL.NS",
          "name": "Indian Hotels (IHCL)",
          "sector": "Consumer Services / Hotels",
          "currency": "INR",
          "refPrice": 781.75,
          "refDate": "2026-10-23",
          "buyLow": 771.2,
          "buyHigh": 787.0,
          "target": 826.5,
          "stop": 752.8,
          "risk": "Medium",
          "thesis": "IHCL posted its 18th straight record quarter and raised FY27 revenue growth guidance to 15–17% on 21 Oct; the stock broke out to a 52-week high and held its gains.",
          "reasons": [
            "Q2 FY27 (21 Oct 2026): consolidated revenue rose about 21% to ₹2,566 crore and net profit about 19% to ₹379.85 crore; domestic Taj RevPAR grew 28%.",
            "FY27 consolidated revenue growth guidance was raised to 15–17% from 12–14%, with 17–19% expected in the hotel segment.",
            "The stock rose 3.9% to a 52-week high on 22 Oct and closed at ₹781.75 on 23 Oct, 13.3 pts ahead of the Nifty over three months and above a rising 50-day average (₹728.78)."
          ],
          "data": [
            [
              "Close (10/23)",
              "₹781.75"
            ],
            [
              "3-month vs index",
              "+13.3 pts"
            ],
            [
              "Distance from 20-day avg",
              "+2.2 ATR"
            ],
            [
              "ATR",
              "2.69% of price"
            ]
          ],
          "watch": "Profit included an exceptional charge tied to an associate's merger, and after a breakout the stock is 2.2 ATR above its 20-day average; the Nifty is risk-off. No earnings inside the window. Skip it if it opens outside ₹771.20–787.00.",
          "sources": [
            [
              "Zee Business – IHCL shares surge 4% after Q2 results to hit 52-week high; FY27 revenue growth guidance raised to 15-17% (Oct 22, 2026)",
              "https://www.zeebiz.com/market-news/news-ihcl-shares-surge-4-after-q2-results-to-hit-52-week-high-fy27-revenue-growth-guidance-raised-to-15-17-404343"
            ],
            [
              "Investing.com – IHCL Q2FY27 slides: 18th record quarter, guidance raised to 17% (Oct 21, 2026)",
              "https://in.investing.com/news/stock-market-news/ihcl-q2fy27-slides-18th-record-quarter-guidance-raised-to-17-93CH-5646010"
            ],
            [
              "Free Press Journal – Indian Hotels Company reports 21% jump in Q2 FY27 revenue to ₹2,566 crore, raises full-year guidance (Oct 21, 2026)",
              "https://www.freepressjournal.in/business/indian-hotels-company-reports-21-jump-in-q2-fy27-revenue-to-2566-crore-raises-full-year-guidance"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 781.75,
            "date": "2026-10-23",
            "researchPrice": 781.75,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹423 cr (min ₹100 cr), price ₹781.75"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg ₹728.78, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +13.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+38.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.69% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.80 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.69,
            "sma20": 734.94,
            "sma50": 728.78,
            "sma200": 689.53,
            "rs1m": 9.3,
            "rs3m": 13.29,
            "fromHigh52": -1.62,
            "fromLow52": 38.36,
            "avgValue20": 4226858051,
            "extAtr": 2.22
          }
        },
        {
          "market": "IN",
          "symbol": "COFORGE",
          "yahoo": "COFORGE.NS",
          "name": "Coforge",
          "sector": "Information Technology / IT Services",
          "currency": "INR",
          "refPrice": 1900.5,
          "refDate": "2026-10-23",
          "buyLow": 1869.0,
          "buyHigh": 1916.25,
          "target": 2034.35,
          "stop": 1813.9,
          "risk": "Medium",
          "thesis": "Coforge's Q2 FY27 (23 Oct) brought record order intake above $1 billion and a raised FY27 margin target, and this week is the first full week to price it in.",
          "reasons": [
            "Q2 FY27 (23 Oct 2026): revenue rose 40.1% year on year to $652.2 million (10.9% sequential growth in constant currency, 3.8% organic).",
            "Order intake topped $1 billion for only the second time, and FY27 EBIT margin guidance was raised to 16% from 15.5%, with 17% targeted for Q4.",
            "The stock closed at ₹1,900.50 on 23 Oct, 37.3 pts ahead of the Nifty over three months, above a rising 50-day average (₹1,863.23) and 0.7 ATR above its 20-day average."
          ],
          "data": [
            [
              "Close (10/23)",
              "₹1,900.50"
            ],
            [
              "3-month vs index",
              "+37.3 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.7 ATR"
            ],
            [
              "ATR",
              "3.31% of price"
            ]
          ],
          "watch": "Net profit (about ₹605 crore) missed the ₹660 crore estimate, organic growth was only 3.8%, and Infosys cut its guidance on 23 Oct, which could weigh on IT stocks. No earnings inside the window. Skip it if it opens outside ₹1,869.00–1,916.25.",
          "sources": [
            [
              "Investing.com – Coforge Q2 FY27 slides: margins upgraded as order intake tops $1B (Oct 23, 2026)",
              "https://ph.investing.com/news/stock-market-news/coforge-q2-fy27-slides-margins-upgraded-as-order-intake-tops-1b-93CH-2646925"
            ],
            [
              "Investing.com – Earnings call transcript: Coforge lifts margins in Q2 on record deal intake (Oct 2026)",
              "https://in.investing.com/news/stock-market-news/earnings-call-transcript-coforge-lifts-margins-in-q2-2026-on-record-deal-intake-93CH-5651470"
            ],
            [
              "Business Upturn – Coforge reports $652.2 million revenue in Q2 FY27 (Oct 23, 2026)",
              "https://businessupturn.com/business/coforge-reports-652-2-million-revenue-in-q2-fy27/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1900.5,
            "date": "2026-10-23",
            "researchPrice": 1900.5,
            "researchDate": "2026-10-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹422 cr (min ₹100 cr), price ₹1,900.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg ₹1863.23, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +37.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+88.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.31% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.80 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.31,
            "sma20": 1856.06,
            "sma50": 1863.23,
            "sma200": 1532.01,
            "rs1m": 8.53,
            "rs3m": 37.31,
            "fromHigh52": -5.97,
            "fromLow52": 88.52,
            "avgValue20": 4217592953,
            "extAtr": 0.71
          }
        }
      ],
      "marketSources": [
        [
          "Danaher Investor Relations – Danaher reports third quarter 2026 results (Oct 21, 2026)",
          "https://investors.danaher.com/2026-10-21-Danaher-Reports-Third-Quarter-2026-Results"
        ],
        [
          "Business Standard – Kotak Mahindra Bank's Q2 consolidated net profit rises 26% to ₹5,645 crore (Oct 24, 2026)",
          "https://www.business-standard.com/companies/quarterly-results/kotak-mahindra-bank-q2-fy27-profit-nii-fcnr-deposits-asset-quality-126102400637_1.html"
        ],
        [
          "Zee Business – IHCL shares surge 4% after Q2 results to hit 52-week high; FY27 revenue growth guidance raised to 15-17% (Oct 22, 2026)",
          "https://www.zeebiz.com/market-news/news-ihcl-shares-surge-4-after-q2-results-to-hit-52-week-high-fy27-revenue-growth-guidance-raised-to-15-17-404343"
        ]
      ]
    },
    {
      "id": "2026-10-19-weekly",
      "horizon": "weekly",
      "date": "2026-10-19",
      "horizonDays": 7,
      "expires": "2026-10-26",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7659.44,
          "summary": "Neutral: the S&P 500 closed at 7,659.44 on 2026-10-16 after its worst week since June, with Nvidia and Tesla down 6–7% on the week. Two picks with catalysts from the past week: Salesforce (BofA double upgrade) and Thermo Fisher (Guggenheim Buy, reports 21 Oct — the list's one binary event). A heavy earnings week (Netflix 20 Oct; Tesla, Meta, IBM 21 Oct) can move the market."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 23146.15,
          "summary": "Risk-off: the Nifty 50 closed at 23,146.15 on 2026-10-16, up three days in a row but still below its 50- and 200-day averages. No India picks this week: the stocks with fresh catalysts (Tech Mahindra, HCLTech, HDFC Bank, ICICI Lombard) fail the weekly checks (overextended or below a falling 50-day average), and no stock on the weekly screen had a dated catalyst in the past week, so the list isn't padded. NSE is closed on 20 Oct for Diwali."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "CRM",
          "yahoo": "CRM",
          "name": "Salesforce",
          "sector": "Information Technology / Software",
          "currency": "USD",
          "refPrice": 240.7,
          "refDate": "2026-10-16",
          "buyLow": 236.18,
          "buyHigh": 242.96,
          "target": 259.91,
          "stop": 228.27,
          "risk": "Medium",
          "thesis": "Bank of America double-upgraded Salesforce to Buy from Underperform on 12 Oct (target $285 from $160), arguing AI strengthens its platform, and the stock has held the gain near its 20-day average.",
          "reasons": [
            "BofA analyst Tal Liani moved Salesforce from Underperform straight to Buy on 12 Oct 2026 and raised the target to $285 from $160, saying CIOs are unlikely to abandon the platforms that hold their business logic and data as AI spreads.",
            "The stock rallied as much as 5.1% to $240.90 on the upgrade and closed the week at $240.70, despite the S&P 500's worst week since June.",
            "It's a strong 3-month leader (up 38.5%, 35.6 pts ahead of the S&P 500), above a rising 50-day average ($230.12) and only 0.8 ATR above its 20-day average, so the entry isn't stretched."
          ],
          "data": [
            [
              "Close (10/16)",
              "$240.70"
            ],
            [
              "3-month vs index",
              "+35.6 pts"
            ],
            [
              "Distance from 20-day avg",
              "+0.8 ATR"
            ],
            [
              "ATR",
              "3.76% of price"
            ]
          ],
          "watch": "Software stocks are volatile (ATR 3.8%), and a heavy mega-cap earnings week (Meta, Tesla, IBM on 21 Oct) can swing the whole tech group. Salesforce's own results are not until late November, outside this window. Skip it if it opens well above $242.96.",
          "sources": [
            [
              "CNBC – An AI pivot will drive Salesforce shares higher, says Bank of America (Oct 12, 2026)",
              "https://www.cnbc.com/2026/10/12/salesforce-to-punch-into-the-green-on-ai-pivot-bank-of-america-says-.html"
            ],
            [
              "Investing.com – BofA double upgrades Salesforce to Buy on AI strategy, nearly doubles target",
              "https://www.investing.com/news/stock-market-news/bofa-double-upgrades-salesforce-to-buy-on-ai-strategy-nearly-doubles-target-4944274"
            ],
            [
              "Benzinga – Salesforce stock gets rare double upgrade from Bank of America",
              "https://www.benzinga.com/markets/tech/26/10/62303548/salesforce-double-upgrade-bank-of-america"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 240.7,
            "date": "2026-10-16",
            "researchPrice": 240.7,
            "researchDate": "2026-10-16",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $2,099M (min $50M), price $240.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $230.12, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +35.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+64.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.77% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.80 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.77,
            "sma20": 233.23,
            "sma50": 230.12,
            "sma200": 199.05,
            "rs1m": -1.17,
            "rs3m": 35.6,
            "fromHigh52": -10.56,
            "fromLow52": 64.5,
            "avgValue20": 2099360396,
            "extAtr": 0.82
          }
        },
        {
          "market": "US",
          "symbol": "TMO",
          "yahoo": "TMO",
          "name": "Thermo Fisher Scientific",
          "sector": "Health Care / Life Science Tools",
          "currency": "USD",
          "refPrice": 690.0,
          "refDate": "2026-10-16",
          "buyLow": 680.59,
          "buyHigh": 694.7,
          "target": 729.98,
          "stop": 664.13,
          "risk": "High",
          "thesis": "Guggenheim rated Thermo Fisher Buy with a $740 target on 15 Oct, joining UBS's recent upgrade, and Q3 results land on 21 Oct inside this window: a binary event.",
          "reasons": [
            "Guggenheim began coverage on 15 Oct 2026 with a Buy rating and a $740 target, calling the shares compelling; UBS had earlier upgraded the stock to Buy with a $730 target.",
            "Revenue grew about 10% year on year with 5% organic growth in the latest reported quarter, and the stock is 2% below its 52-week high of $704.",
            "It's a strong leader: up 31.1% in 3 months (28.2 pts ahead of the S&P 500), above a rising 50-day average ($636.69) and 1.1 ATR above its 20-day average."
          ],
          "data": [
            [
              "Close (10/16)",
              "$690.00"
            ],
            [
              "3-month vs index",
              "+28.2 pts"
            ],
            [
              "Distance from 20-day avg",
              "+1.1 ATR"
            ],
            [
              "ATR",
              "2.73% of price"
            ]
          ],
          "watch": "BINARY EVENT: Q3 results are due on 21 Oct, inside this window; a miss or weak guidance could gap the stock through the stop. Some valuation models flag it as rich near its high. This is the list's one binary event; size it small. Skip it if it opens well above $694.70.",
          "sources": [
            [
              "MarketScreener – Guggenheim initiates coverage on Thermo Fisher Scientific with Buy rating, $740 price target (Oct 15, 2026)",
              "https://www.marketscreener.com/news/guggenheim-initiates-coverage-on-thermo-fisher-scientific-with-buy-rating-740-price-target-ce785dd3dc89f620"
            ],
            [
              "Investing.com – Guggenheim reiterates Thermo Fisher Scientific stock Buy rating",
              "https://in.investing.com/news/stock-market-news/guggenheim-reiterates-thermo-fisher-scientific-stock-buy-rating-93CH-5634853"
            ],
            [
              "CNBC – Here are Thursday's biggest analyst calls: Nvidia, CoreWeave, Walmart, Crocs, CarMax, Regeneron & more (Oct 15, 2026)",
              "https://www.cnbc.com/2026/10/15/thursday-big-wall-street-analyst-calls-like-coreweave.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 690.0,
            "date": "2026-10-16",
            "researchPrice": 690.0,
            "researchDate": "2026-10-16",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,478M (min $50M), price $690.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $636.69, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +28.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+58.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.73% of price (max 5.0% for weekly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.80 (min 1.8)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.73,
            "sma20": 668.35,
            "sma50": 636.69,
            "sma200": 547.32,
            "rs1m": 4.53,
            "rs3m": 28.22,
            "fromHigh52": -1.99,
            "fromLow52": 58.52,
            "avgValue20": 1478434855,
            "extAtr": 1.15
          },
          "eventRisk": "Earnings on 2026-10-21, inside the holding window"
        }
      ],
      "marketSources": [
        [
          "TipRanks – Major earnings this week (October 19–23, 2026)",
          "https://www.tipranks.com/news/major-earnings-this-week-october-19-23-2026"
        ],
        [
          "Kiplinger – Earnings calendar and analysis for this week (October 19–23)",
          "https://www.kiplinger.com/investing/stocks/17494/next-week-earnings-calendar-stocks"
        ],
        [
          "Goodreturns – Stocks to watch on October 19: Bajaj Finance, Hindustan Zinc, UltraTech Cement, HDFC Bank in focus",
          "https://www.goodreturns.in/personal-finance/stocks-to-watch-on-october-19-bajaj-finance-hindustan-zinc-ultratech-cement-hdfc-bank-in-focus-1542335.html"
        ]
      ]
    },
    {
      "id": "2026-10-01-monthly",
      "horizon": "monthly",
      "date": "2026-10-01",
      "horizonDays": 30,
      "expires": "2026-10-31",
      "criteriaVersion": "2026-09-30",
      "revisionOf": "2026-09-30-monthly",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7670.84,
          "summary": "Risk-on: the S&P 500 closed at 7,670.84 on 2026-09-29, above its rising 50-day average (1-month -0.5%, 3-month +2.3%). Leadership is in software/AI, refiners and healthcare. Picks come only from stocks that pass every rule check and have a fresh analyst or business catalyst. Prices are exact exchange closes and will be re-anchored to the 30 Sep close automatically after the US session."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 22620.45,
          "summary": "Risk-off: the Nifty 50 closed at 22,620.45 on 2026-09-30, below both its 50-day (23,902) and 200-day (24,373) averages (3-month -6.4%), with FIIs selling. Only stocks beating the falling index with a dated catalyst qualify, so this list is shorter than usual. NSE is closed Fri 2 Oct (Gandhi Jayanti)."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "MSFT",
          "yahoo": "MSFT",
          "name": "Microsoft",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 512.9,
          "refDate": "2026-09-30",
          "buyLow": 503.92,
          "buyHigh": 515.89,
          "target": 551.82,
          "stop": 488.95,
          "risk": "Low",
          "thesis": "One of the last holdout analysts turned bullish, and targets are rising, with steady, low-volatility gains.",
          "reasons": [
            "Stifel upgraded it to Buy from Hold on 23 Sep (target $575 from $530), citing Azure growth, Microsoft 365 Copilot adoption and OpenAI-related revenue.",
            "Piper Sandler raised its target to $610 from $550 on 29 Sep. 52 of 55 analysts rate it Buy (avg target ≈ $576).",
            "It's up about 34 pts vs the S&P 500 over 3 months and above a rising 50-day average, with low volatility (ATR 2.3%)."
          ],
          "data": [
            [
              "Close (09/29)",
              "$508.96"
            ],
            [
              "3-month vs index",
              "+34.1 pts"
            ],
            [
              "Stifel",
              "Upgrade to Buy, $575"
            ],
            [
              "Piper target",
              "$610 (29 Sep)"
            ]
          ],
          "watch": "Q1 FY27 results come in late October, inside this window: reassess before the report. AI capex headlines can swing the stock.",
          "sources": [
            [
              "CNBC – Microsoft will get a boost from Azure and Copilot, Stifel says",
              "https://www.cnbc.com/2026/09/23/microsoft-will-get-a-boost-from-azure-and-copilot-stifel-says.html"
            ],
            [
              "Bloomberg – Microsoft rises as one of last analyst holdouts gets bullish",
              "https://www.bloomberg.com/news/articles/2026-09-23/microsoft-rises-as-one-of-last-analyst-holdouts-turns-bullish"
            ],
            [
              "TheStreet – Stifel upgrades Microsoft",
              "https://www.thestreet.com/investing/stocks/stifel-upgrades-microsoft-stock-rating-price-target-msft"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 512.9,
            "date": "2026-09-30",
            "researchPrice": 508.96,
            "researchDate": "2026-09-29",
            "diffPct": -0.77,
            "original": {
              "refPrice": 508.96,
              "refDate": "2026-09-29",
              "buyLow": 500.05,
              "buyHigh": 511.93,
              "target": 547.58,
              "stop": 485.19
            },
            "status": "adjusted",
            "corrected": {
              "from": 518.19,
              "note": "reference had been taken while the session was still trading; corrected to the official close"
            }
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $10,711M (min $50M), price $512.9"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $482.56, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +31.2 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+46.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.3% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.3,
            "sma20": 500.5,
            "sma50": 482.56,
            "sma200": 432.45,
            "rs1m": 1.56,
            "rs3m": 31.22,
            "fromHigh52": -7.37,
            "fromLow52": 46.88,
            "avgValue20": 10710936229
          },
          "eventRisk": "Earnings on 2026-10-28, inside the holding window"
        },
        {
          "market": "US",
          "symbol": "TMO",
          "yahoo": "TMO",
          "name": "Thermo Fisher Scientific",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 675.05,
          "refDate": "2026-09-30",
          "buyLow": 661.72,
          "buyHigh": 677.17,
          "target": 723.5,
          "stop": 642.43,
          "risk": "Low–Medium",
          "thesis": "A low-volatility healthcare leader with an upgrade and target raises this month.",
          "reasons": [
            "UBS upgraded it to Buy from Neutral (8 Sep), raising its target to $730 from $540. Deutsche Bank raised its target to $720 from $635 (25 Sep).",
            "Management keeps FY26 EPS guidance of $24.93–25.33. The stock is up 47% in a year.",
            "It's up about 33 pts vs the S&P 500 over 3 months, above a rising 50-day average, with ATR of only 2.3%."
          ],
          "data": [
            [
              "Close (09/29)",
              "$679.61"
            ],
            [
              "3-month vs index",
              "+33.3 pts"
            ],
            [
              "UBS",
              "Upgrade to Buy, $730"
            ],
            [
              "Deutsche target",
              "$720 (25 Sep)"
            ]
          ],
          "watch": "Q3 results on 21 Oct fall inside this window: reassess before the report. Bernstein stays at Hold (26 Sep).",
          "sources": [
            [
              "Yahoo Finance – Why analysts are watching Thermo Fisher",
              "https://finance.yahoo.com/news/why-analysts-closely-watching-thermo-020838610.html"
            ],
            [
              "Thermo Fisher – Investor relations",
              "https://ir.thermofisher.com/investors/overview/default.aspx"
            ],
            [
              "Simply Wall St – Thermo Fisher forecast",
              "https://simplywall.st/stocks/us/pharmaceuticals-biotech/nyse-tmo/thermo-fisher-scientific/future"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 675.05,
            "date": "2026-09-30",
            "researchPrice": 679.61,
            "researchDate": "2026-09-29",
            "diffPct": 0.68,
            "status": "adjusted",
            "original": {
              "refPrice": 681.37,
              "refDate": "2026-09-30",
              "buyLow": 667.92,
              "buyHigh": 683.51,
              "target": 730.27,
              "stop": 648.44
            },
            "corrected": {
              "from": 681.37,
              "note": "reference had been taken while the session was still trading; corrected to the official close"
            }
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,472M (min $50M), price $675.05"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $613.28, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +29.2 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+55.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.27% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.27,
            "sma20": 642.25,
            "sma50": 613.28,
            "sma200": 541.81,
            "rs1m": 9.84,
            "rs3m": 29.25,
            "fromHigh52": -1.26,
            "fromLow52": 55.09,
            "avgValue20": 1472330249
          },
          "eventRisk": "Earnings on 2026-10-21, inside the holding window"
        },
        {
          "market": "US",
          "symbol": "MPC",
          "yahoo": "MPC",
          "name": "Marathon Petroleum",
          "sector": "Energy / Refining",
          "currency": "USD",
          "refPrice": 395.42,
          "refDate": "2026-09-30",
          "buyLow": 384.48,
          "buyHigh": 399.06,
          "target": 442.79,
          "stop": 366.27,
          "risk": "Medium",
          "thesis": "The leader in the market's strongest sector, while refining margins sit near records.",
          "reasons": [
            "The US 3-2-1 crack spread was about $73/bbl on 22 Sep, near the all-time record. The August average ($65.61) was the highest monthly figure since 2006.",
            "It's up about 51 pts vs the S&P 500 over 3 months, and within 1 ATR of its 20-day average after a pullback from the Sep high.",
            "Q3 profits will reflect record margins. Results come after this window (early November)."
          ],
          "data": [
            [
              "Close (09/29)",
              "$392.03"
            ],
            [
              "3-month vs index",
              "+51.0 pts"
            ],
            [
              "3-2-1 crack (22 Sep)",
              "$73.12/bbl"
            ],
            [
              "From 52-week high",
              "-9.1%"
            ]
          ],
          "watch": "A Gulf ceasefire or a US diesel-export ban would compress margins fast. Don't also hold PSX (weekly) in size.",
          "sources": [
            [
              "thetrading.tools – 3-2-1 crack spread",
              "https://www.thetrading.tools/crack-spread"
            ],
            [
              "Seeking Alpha – biggest one-month energy gainers (Sep)",
              "https://seekingalpha.com/news/4647494-these-10-energy-stocks-posted-the-biggest-one-month-gains-as-september-ends"
            ],
            [
              "Forbes – Refining stocks soar as crack spread hits record",
              "https://www.forbes.com/sites/garthfriesen/2026/07/23/refining-stocks-soar-as-crack-spread-hits-record-high-in-2026/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 395.42,
            "date": "2026-09-30",
            "researchPrice": 392.03,
            "researchDate": "2026-09-29",
            "diffPct": -0.86,
            "original": {
              "refPrice": 392.03,
              "refDate": "2026-09-29",
              "buyLow": 381.19,
              "buyHigh": 395.64,
              "target": 439.0,
              "stop": 363.13
            },
            "status": "adjusted",
            "corrected": {
              "from": 398.83,
              "note": "reference had been taken while the session was still trading; corrected to the official close"
            }
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,216M (min $50M), price $395.42"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $361.16, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +47.0 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+144.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.61% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.61,
            "sma20": 397.95,
            "sma50": 361.16,
            "sma200": 259.36,
            "rs1m": 6.37,
            "rs3m": 47.04,
            "fromHigh52": -8.27,
            "fromLow52": 144.19,
            "avgValue20": 1215955455
          }
        },
        {
          "market": "US",
          "symbol": "GILD",
          "yahoo": "GILD",
          "name": "Gilead Sciences",
          "sector": "Health Care / Biotech",
          "currency": "USD",
          "refPrice": 149.05,
          "refDate": "2026-09-30",
          "buyLow": 146.4,
          "buyHigh": 149.93,
          "target": 160.54,
          "stop": 141.98,
          "risk": "Low–Medium",
          "thesis": "A steady large-cap biotech with its HIV-prevention franchise widening and a raised target.",
          "reasons": [
            "HSBC raised its target to $175 from $155 (10 Sep).",
            "It expanded lenacapavir licensing to a once-yearly PrEP formulation (16 Sep) and agreed a PAHO access pathway for 14 countries (15 Sep).",
            "It's up about 17 pts vs the S&P 500 over 3 months and above a rising 50-day average, with ATR of 2.4%."
          ],
          "data": [
            [
              "Close (09/29)",
              "$151.28"
            ],
            [
              "3-month vs index",
              "+17.4 pts"
            ],
            [
              "HSBC target",
              "$175 (from $155)"
            ],
            [
              "Lenacapavir",
              "Once-yearly PrEP in Phase 3"
            ]
          ],
          "watch": "Q3 results come in late October, inside this window: reassess before them. Drug-pricing policy headlines are the main risk.",
          "sources": [
            [
              "Gilead – Newsroom",
              "https://www.gilead.com/news"
            ],
            [
              "Yahoo Finance – Can lenacapavir power Gilead's next growth phase?",
              "https://finance.yahoo.com/healthcare/articles/lenacapavir-power-gilead-sciences-gild-235203626.html"
            ],
            [
              "CNBC – Gilead quote and news",
              "https://www.cnbc.com/quotes/GILD"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 149.05,
            "date": "2026-09-30",
            "researchPrice": 151.28,
            "researchDate": "2026-09-29",
            "diffPct": 1.5,
            "original": {
              "refPrice": 151.28,
              "refDate": "2026-09-29",
              "buyLow": 148.59,
              "buyHigh": 152.18,
              "target": 162.94,
              "stop": 144.1
            },
            "status": "adjusted",
            "corrected": {
              "from": 150.27,
              "note": "reference had been taken while the session was still trading; corrected to the official close"
            }
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $883M (min $50M), price $149.05"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $142.57, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +16.1 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+37.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.35% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.35,
            "sma20": 149.09,
            "sma50": 142.57,
            "sma200": 136.44,
            "rs1m": 2.3,
            "rs3m": 16.07,
            "fromHigh52": -5.24,
            "fromLow52": 37.42,
            "avgValue20": 883304932
          },
          "eventRisk": "Earnings on 2026-10-29, inside the holding window"
        },
        {
          "market": "IN",
          "symbol": "PAYTM",
          "yahoo": "PAYTM.NS",
          "name": "One 97 Communications (Paytm)",
          "sector": "Financial Services / Fintech",
          "currency": "INR",
          "refPrice": 1678.0,
          "refDate": "2026-09-30",
          "buyLow": 1633.15,
          "buyHigh": 1692.95,
          "target": 1872.4,
          "stop": 1558.35,
          "risk": "High",
          "thesis": "A new UPI merchant fee starts inside this window, and the leader has pulled back from its high.",
          "reasons": [
            "NPCI will apply a 0.4% merchant discount rate on person-to-merchant UPI payments above ₹2,000 from 15 Oct 2026. That's a direct revenue line for Paytm.",
            "Bernstein made it a top pick (target ₹2,200). Jefferies raised to ₹2,100 from ₹1,600, and Ambit rates it Buy (₹2,100).",
            "It's up about 44 pts vs the Nifty over 3 months and has pulled back about 7% from its 11 Sep post-listing high of ₹1,807.50."
          ],
          "data": [
            [
              "Close (09/30)",
              "₹1,678.0"
            ],
            [
              "3-month vs index",
              "+43.8 pts"
            ],
            [
              "UPI MDR",
              "0.4% from 15 Oct"
            ],
            [
              "Broker targets",
              "₹2,100–2,200"
            ]
          ],
          "watch": "It's volatile (ATR 3.6%) and depends on the regulator. If the MDR start is delayed, the thesis weakens. Q2 results come in late October.",
          "sources": [
            [
              "BusinessToday – Paytm hits 52-week high; brokerage expects IPO price",
              "https://www.businesstoday.in/markets/stocks/story/paytm-shares-hit-52-week-high-brokerage-expects-stock-to-cross-ipo-price-554904-2026-09-11"
            ],
            [
              "BusinessToday – Paytm shares to rally to ₹1,800?",
              "https://www.businesstoday.in/markets/story/paytm-shares-to-rally-to-rs-1800-analyst-decode-strong-momentum-should-you-buy-551502-2026-08-26"
            ],
            [
              "BusinessToday – Paytm jumps 5%, company clarifies on AI report",
              "https://www.businesstoday.in/markets/stocks/story/paytm-shares-jump-5-to-hit-52-week-high-company-clarifies-on-ai-report-554234-2026-09-09"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1678.0,
            "date": "2026-09-30",
            "researchPrice": 1678.0,
            "researchDate": "2026-09-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹744 cr (min ₹100 cr), price ₹1,678.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg ₹1605.66, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +43.8 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+80.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.56% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.56,
            "sma20": 1733.73,
            "sma50": 1605.66,
            "sma200": 1273.44,
            "rs1m": 8.78,
            "rs3m": 43.81,
            "fromHigh52": -9.57,
            "fromLow52": 80.31,
            "avgValue20": 7442140171
          }
        },
        {
          "market": "IN",
          "symbol": "LAURUSLABS",
          "yahoo": "LAURUSLABS.NS",
          "name": "Laurus Labs",
          "sector": "Healthcare / Pharma CDMO",
          "currency": "INR",
          "refPrice": 1980.0,
          "refDate": "2026-09-30",
          "buyLow": 1945.25,
          "buyHigh": 1991.6,
          "target": 2130.5,
          "stop": 1887.4,
          "risk": "Medium",
          "thesis": "Record highs backed by earnings, with Q2 results due inside the window.",
          "reasons": [
            "Q1 FY27 revenue was ₹2,026 cr (+29% YoY) and net profit ₹368 cr (+126% YoY).",
            "It set successive all-time highs on 21–24 Sep (₹2,050) and closed at ₹1,980 on 30 Sep, a shallow pullback.",
            "It's up about 35 pts vs the Nifty over 3 months and above a rising 50-day average, in a falling market."
          ],
          "data": [
            [
              "Close (09/30)",
              "₹1,980.0"
            ],
            [
              "3-month vs index",
              "+34.8 pts"
            ],
            [
              "Q1 FY27 profit",
              "₹368 cr (+126%)"
            ],
            [
              "All-time high",
              "₹2,050 (24 Sep)"
            ]
          ],
          "watch": "Q2 FY27 results come in late October: reassess before them. After a 96% six-month run, any earnings miss would be punished.",
          "sources": [
            [
              "Business Standard – Laurus Labs company page",
              "https://www.business-standard.com/company/laurus-labs-45955.html"
            ],
            [
              "Screener – Laurus Labs financials",
              "https://www.screener.in/company/LAURUSLABS/consolidated/"
            ],
            [
              "Trendlyne – Laurus Labs",
              "https://trendlyne.com/equity/4984/LAURUSLABS/laurus-labs-ltd/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1980.0,
            "date": "2026-09-30",
            "researchPrice": 1980.0,
            "researchDate": "2026-09-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹317 cr (min ₹100 cr), price ₹1,980.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg ₹1873.1, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +34.8 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+139.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.34% of price (max 4.5% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.34,
            "sma20": 1957.37,
            "sma50": 1873.1,
            "sma200": 1358.28,
            "rs1m": 12.42,
            "rs3m": 34.81,
            "fromHigh52": -3.66,
            "fromLow52": 139.35,
            "avgValue20": 3166146382
          },
          "eventRisk": "Earnings on 2026-10-22, inside the holding window"
        }
      ],
      "marketSources": [
        [
          "Business Standard – Stock market live, Sep 30, 2026",
          "https://www.business-standard.com/markets/news/stock-market-live-september-30-sensex-today-nifty-gift-nifty-crude-oil-price-adroit-industries-share-ipo-today-126093000100_1.html"
        ],
        [
          "ZeeBiz – NSE/BSE holidays October 2026",
          "https://www.zeebiz.com/market-news/news-stock-market-holiday-october-2026-nse-bse-to-remain-closed-for-11-days-check-full-list-402881"
        ],
        [
          "Yahoo Finance – Stock market news for Sep 29, 2026",
          "https://finance.yahoo.com/markets/stocks/articles/stock-market-news-sep-29-083000758.html"
        ]
      ]
    },
    {
      "id": "2026-09-30-monthly",
      "horizon": "monthly",
      "date": "2026-09-30",
      "horizonDays": 30,
      "expires": "2026-10-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7683.69,
          "summary": "S&P 500 fell 0.8% to 7,683.69 on Sep 29. The 30-year Treasury yield hit its highest level since 2002 and Conference Board consumer confidence dropped to 81.9 (from 88.6). Energy is the best S&P sector in 2026 (about +39% YTD) as the US-Iran conflict keeps Brent above $100; consumer discretionary is the laggard (about -9%). In a tape like this the picks lean toward sectors with real earnings or contract momentum, not toward broad beta."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 22716.2,
          "summary": "Nifty 50 closed at 22,716.20 (-0.28%) and Sensex at 72,529.07 on Sep 29. FIIs sold a net ₹5,353 crore that day and the Sensex is down about 13% in 2026. Crude above $100 and rising US yields are the headwinds. Pharma (Nifty Pharma about +18% YTD) and metals are the sectors still rising, and defence has fresh order visibility. India VIX is 13.3, so moves are orderly rather than panicky."
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "MU",
          "yahoo": "MU",
          "name": "Micron Technology",
          "sector": "Semiconductors / AI memory",
          "currency": "USD",
          "refPrice": 1065.08,
          "refDate": "2026-09-29",
          "buyLow": 1040,
          "buyHigh": 1070,
          "target": 1175,
          "stop": 975,
          "risk": "High",
          "thesis": "The single strongest earnings-momentum story in the US market, with its catalyst landing today.",
          "reasons": [
            "Reports fiscal Q4 after the close on Sep 30. Consensus is about $51.2B revenue (+352% YoY) and $31.73 EPS versus $3.03 a year ago.",
            "Last quarter's guide was $50.0B ±$1.0B revenue at about 86% gross margin, so AI memory (HBM) supply is still tight.",
            "JPMorgan, Morgan Stanley and Bank of America all rate it positively going into the print."
          ],
          "data": [
            [
              "Close (Sep 29)",
              "$1,065.08"
            ],
            [
              "Day range",
              "$1,057.70 – $1,082.66"
            ],
            [
              "YTD",
              "+279%"
            ],
            [
              "Q4 consensus EPS",
              "$31.73 (vs $3.03)"
            ]
          ],
          "watch": "Earnings are a binary event, and a stock that is up 279% has no room for a soft guide. The safer entry is after the report: buy only if it holds the buy zone the next morning.",
          "sources": [
            [
              "Trefis – MU earnings preview (Sep 29, 2026)",
              "https://www.trefis.com/stock/mu/articles/616909/how-will-micron-technology-stock-react-to-its-upcoming-earnings-5/2026-09-29"
            ],
            [
              "24/7 Wall St. – Micron guidance preview",
              "https://247wallst.com/investing/2026/09/29/microns-earnings-guidance-may-look-weak-tomorrow-buy-mu-stock-anyway/"
            ],
            [
              "GuruFocus – MU Q4 2026 preview",
              "https://www.gurufocus.com/news/9101080/micron-technology-mu-q4-2026-earnings-preview-analysts-optimistic"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1065.08,
            "date": "2026-09-29",
            "researchPrice": 1065.08,
            "researchDate": "2026-09-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $24,971M (min $50M), price $1,065.08"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close above 50-day avg $949.71, 50-day avg falling"
            },
            {
              "name": "Relative strength",
              "pass": false,
              "detail": "3-month return vs index -10.0 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+565.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 4.41% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": false,
              "detail": "R:R 1.50 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 4.41,
            "sma20": 1005.52,
            "sma50": 949.71,
            "sma200": 669.11,
            "rs1m": 14.7,
            "rs3m": -10.02,
            "fromHigh52": -15.13,
            "fromLow52": 565.8,
            "avgValue20": 24970750143
          },
          "eventRisk": "Earnings on 2026-09-30, inside the holding window"
        },
        {
          "market": "US",
          "symbol": "BA",
          "yahoo": "BA",
          "name": "Boeing",
          "sector": "Aerospace & Defense",
          "currency": "USD",
          "refPrice": 187.68,
          "refDate": "2026-09-29",
          "buyLow": 186,
          "buyHigh": 192,
          "target": 205,
          "stop": 177,
          "risk": "Medium",
          "thesis": "A fresh, company-specific catalyst that the market had only a few after-hours minutes to price in.",
          "reasons": [
            "On Sep 29 the US Navy picked Boeing over Northrop Grumman for the F/A-XX sixth-generation carrier fighter, a development contract worth more than $20B.",
            "This is Boeing's second sixth-generation fighter win in two years. It refills the defense backlog as Super Hornet production winds down.",
            "The stock rose about 1.8% in the regular session and another ~2.3% after hours. Defense contract wins of this size often keep drawing buyers for days as analysts raise estimates."
          ],
          "data": [
            [
              "Close (Sep 29)",
              "$187.68"
            ],
            [
              "After-hours",
              "≈ +2.3%"
            ],
            [
              "Contract value",
              "$20B+ (development)"
            ],
            [
              "Competitor",
              "Northrop Grumman (lost)"
            ]
          ],
          "watch": "Buying above $192 means chasing the gap. Commercial-jet delivery numbers (early October) can swing the stock either way.",
          "sources": [
            [
              "Boeing IR – U.S. Navy selects Boeing for F/A-XX",
              "https://investors.boeing.com/investors/news/press-release-details/2026/U-S--Navy-Selects-Boeing-for-FA-XX-Program/default.aspx"
            ],
            [
              "GuruFocus – BA wins $20B contract, shares rise",
              "https://www.gurufocus.com/news/9102539/boeing-ba-wins-20-billion-us-navy-fighter-contract-shares-rise-23"
            ],
            [
              "Seeking Alpha – 2nd major stealth jet program",
              "https://seekingalpha.com/news/4648316-boeing-wins-20b-navy-fighter-contract-its-2nd-major-stealth-jet-program"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 187.68,
            "date": "2026-09-29",
            "researchPrice": 187.68,
            "researchDate": "2026-09-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,487M (min $50M), price $187.68"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close below 50-day avg $213.34, 50-day avg falling"
            },
            {
              "name": "Relative strength",
              "pass": false,
              "detail": "3-month return vs index -15.6 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": false,
              "detail": "+6.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-2.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.27% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": false,
              "detail": "R:R 1.33 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.27,
            "sma20": 202.63,
            "sma50": 213.34,
            "sma200": 220.95,
            "rs1m": -10.02,
            "rs3m": -15.59,
            "fromHigh52": -26.21,
            "fromLow52": 6.17,
            "avgValue20": 1486513271
          },
          "eventRisk": "Earnings on 2026-10-28, inside the holding window"
        },
        {
          "market": "US",
          "symbol": "LLY",
          "yahoo": "LLY",
          "name": "Eli Lilly",
          "sector": "Healthcare / Pharma",
          "currency": "USD",
          "refPrice": 1184.63,
          "refDate": "2026-09-29",
          "buyLow": 1165,
          "buyHigh": 1190,
          "target": 1265,
          "stop": 1125,
          "risk": "Low–Medium",
          "thesis": "A defensive-growth name about 8% below its August high, with a new product ramping up.",
          "reasons": [
            "Its oral GLP-1 pill Foundayo (orforglipron) is on the market, including the Medicare GLP-1 Bridge program at $50/month. That opens a much bigger patient pool than injectables.",
            "Healthcare is one of the sectors printing 52-week highs while consumer names slide, which makes it a good place to hide in a rising-yield tape.",
            "The pullback from the $1,292.65 high (Aug 19) gives room to run into Q3 earnings season."
          ],
          "data": [
            [
              "Close (Sep 28)",
              "$1,184.78"
            ],
            [
              "52-week high",
              "$1,292.65 (Aug 19, 2026)"
            ],
            [
              "Distance from high",
              "≈ -8.3%"
            ],
            [
              "Key product",
              "Foundayo (oral GLP-1)"
            ]
          ],
          "watch": "The reference price is the Sep 28 close because a verified Sep 29 close wasn't available. Check the live quote first. Drug-pricing headlines out of Washington are the main risk.",
          "sources": [
            [
              "ad-hoc-news – LLY last trade Sep 28, 2026",
              "https://www.ad-hoc-news.de/boerse/news/nachboerse/eli-lilly-stock-last-trades-at-usd-1-186-07-on-september-28-2026/70194978"
            ],
            [
              "Yahoo Finance – Lilly up ~7% in a week",
              "https://finance.yahoo.com/healthcare/articles/lilly-around-7-week-buy-124900308.html"
            ],
            [
              "Parameter – LLY 52-week peak on regulatory wins",
              "https://parameter.io/eli-lilly-lly-stock-hits-all-time-52-week-peak-on-regulatory-wins/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1184.63,
            "date": "2026-09-29",
            "researchPrice": 1184.78,
            "researchDate": "2026-09-28",
            "diffPct": 0.01,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $2,595M (min $50M), price $1,184.63"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close above 50-day avg $1178.28, 50-day avg falling"
            },
            {
              "name": "Relative strength",
              "pass": false,
              "detail": "3-month return vs index -3.5 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+65.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.63% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": false,
              "detail": "R:R 1.67 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.63,
            "sma20": 1152.71,
            "sma50": 1178.28,
            "sma200": 1072.06,
            "rs1m": 1.38,
            "rs3m": -3.52,
            "fromHigh52": -8.36,
            "fromLow52": 65.43,
            "avgValue20": 2594541319
          },
          "eventRisk": "Earnings on 2026-10-29, inside the holding window"
        },
        {
          "market": "US",
          "symbol": "MPC",
          "yahoo": "MPC",
          "name": "Marathon Petroleum",
          "sector": "Energy / Refining",
          "currency": "USD",
          "refPrice": 392.03,
          "refDate": "2026-09-29",
          "buyLow": 382,
          "buyHigh": 394,
          "target": 422,
          "stop": 366,
          "risk": "Medium",
          "thesis": "The leading stock in the leading sector, with Q3 profits already baked into refining margins.",
          "reasons": [
            "The US 3-2-1 crack spread was $73.12/bbl on Sep 22, close to the all-time record. The August average ($65.61) was the highest monthly figure since 2006. Every Q3 barrel MPC refined earned that margin.",
            "Gulf export blockades have US refiners running above 100% of nameplate capacity.",
            "MPC is up about 10% in September and nearly doubled in 2026, with a Strong Buy quant rating. It sits about 8% under its Sep 18 all-time high of $424.89."
          ],
          "data": [
            [
              "Close (Sep 29)",
              "$391.99"
            ],
            [
              "All-time high",
              "$424.89 (Sep 18, 2026)"
            ],
            [
              "1-month change",
              "≈ +10%"
            ],
            [
              "3-2-1 crack (Sep 22)",
              "$73.12/bbl"
            ]
          ],
          "watch": "A ceasefire or a US diesel-export ban would compress margins quickly. Treat the $366 stop seriously.",
          "sources": [
            [
              "thetrading.tools – 3-2-1 crack spread",
              "https://www.thetrading.tools/crack-spread"
            ],
            [
              "Seeking Alpha – energy stocks' biggest September gains",
              "https://seekingalpha.com/news/4647494-these-10-energy-stocks-posted-the-biggest-one-month-gains-as-september-ends"
            ],
            [
              "Forbes – refining stocks soar as crack spread hits record",
              "https://www.forbes.com/sites/garthfriesen/2026/07/23/refining-stocks-soar-as-crack-spread-hits-record-high-in-2026/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 392.03,
            "date": "2026-09-29",
            "researchPrice": 391.99,
            "researchDate": "2026-09-29",
            "diffPct": -0.01,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $1,229M (min $50M), price $392.03"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 50-day avg $359.65, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +51.0 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+142.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.69% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": false,
              "detail": "R:R 1.55 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.69,
            "sma20": 397.33,
            "sma50": 359.65,
            "sma200": 258.32,
            "rs1m": 6.82,
            "rs3m": 51.04,
            "fromHigh52": -9.06,
            "fromLow52": 142.1,
            "avgValue20": 1228876765
          }
        },
        {
          "market": "US",
          "symbol": "JPM",
          "yahoo": "JPM",
          "name": "JPMorgan Chase",
          "sector": "Financials / Banks",
          "currency": "USD",
          "refPrice": 334.98,
          "refDate": "2026-09-29",
          "buyLow": 328.14,
          "buyHigh": 337.91,
          "target": 355.49,
          "stop": 319.35,
          "risk": "Low–Medium",
          "thesis": "It kicks off Q3 earnings season inside the 1-month window, and a steep yield curve helps it.",
          "reasons": [
            "Q3 results come before the open on Oct 13. Consensus is $5.84 EPS (+15.2% YoY) on about $51.5B revenue, with FY26 EPS seen at $24.29 (+19.4%).",
            "Long yields at 24-year highs widen what banks earn on new loans, and JPM is the best-run balance sheet for capturing that.",
            "It trades about 6% below its high, against an analyst target of $406. A $1.65 dividend goes ex on Oct 6."
          ],
          "data": [
            [
              "Price (late Sep)",
              "≈ $343"
            ],
            [
              "Q3 EPS est.",
              "$5.84 (+15.2% YoY)"
            ],
            [
              "Earnings date",
              "Oct 13 (pre-market)"
            ],
            [
              "Analyst target",
              "$406"
            ]
          ],
          "watch": "Weak consumer confidence could show up as higher card-loss provisions. That is the number to watch on Oct 13.",
          "sources": [
            [
              "TIKR – JPM 6% below its high; what Q3 must prove",
              "https://www.tikr.com/blog/jpmorgan-stock-sits-6-below-its-high-after-a-record-year-heres-what-q3-earnings-must-prove"
            ],
            [
              "inkl – JPMorgan quarterly earnings preview",
              "https://www.inkl.com/news/jpmorgan-chases-quarterly-earnings-preview-what-you-need-to-know"
            ],
            [
              "X / Markets Today – HSBC resumes bank coverage (Sep 28)",
              "https://x.com/marketsday/status/2104555743601189209"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 334.98,
            "date": "2026-09-29",
            "researchPrice": 343.0,
            "researchDate": "2026-09-29",
            "diffPct": 2.39,
            "original": {
              "refPrice": 343.0,
              "refDate": "2026-09-29",
              "buyLow": 336,
              "buyHigh": 346,
              "target": 364,
              "stop": 327
            },
            "status": "adjusted"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $2,785M (min $50M), price $334.98"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close below 50-day avg $353.18, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +0.1 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+20.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-2.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.96% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": false,
              "detail": "R:R 1.64 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.96,
            "sma20": 349.16,
            "sma50": 353.18,
            "sma200": 321.56,
            "rs1m": -5.8,
            "rs3m": 0.05,
            "fromHigh52": -8.6,
            "fromLow52": 20.02,
            "avgValue20": 2784634415
          },
          "eventRisk": "Earnings on 2026-10-13, inside the holding window"
        },
        {
          "market": "IN",
          "symbol": "DRREDDY",
          "yahoo": "DRREDDY.NS",
          "name": "Dr. Reddy's Laboratories",
          "sector": "Pharma",
          "currency": "INR",
          "refPrice": 1251.9,
          "refDate": "2026-09-29",
          "buyLow": 1230,
          "buyHigh": 1255,
          "target": 1345,
          "stop": 1195,
          "risk": "Low–Medium",
          "thesis": "A fresh broker upgrade inside the best-performing sector of a falling market.",
          "reasons": [
            "Citi upgraded the stock on Sep 29, its first upgrade in three years. It raised FY27/28/29 EPS estimates by 2%/5%/19% and sees the US Abatacept biosimilar plus Semaglutide in Canada adding $350–400M in revenue.",
            "The stock rose for a third straight session (+2.53%), outperforming a Nifty that fell 0.28%.",
            "Dr. Reddy's is up about 10% YTD while the Nifty is down about 8%, so it has outperformed on every major timeframe."
          ],
          "data": [
            [
              "Close (Sep 29)",
              "₹1,251.90 (+2.53%)"
            ],
            [
              "52-week range",
              "₹1,101 – ₹1,414.90"
            ],
            [
              "YTD vs Nifty",
              "+10.2% vs -8.4%"
            ],
            [
              "Trigger",
              "Citi upgrade"
            ]
          ],
          "watch": "It still has open USFDA observations, so any warning-letter news would hurt. Q2 FY27 results are due in late October.",
          "sources": [
            [
              "Business Standard – Dr Reddy's up for third straight session",
              "https://www.business-standard.com/markets/capital-market-news/dr-reddys-laboratories-ltd-up-for-third-straight-session-126092900585_1.html"
            ],
            [
              "India Infoline – Dr Reddy's hits 52-week high; pharma rally",
              "https://www.indiainfoline.com/news/companies/dr-reddys-hits-52-week-high-despite-usfda-observations-biologics-pipeline-and-pharma-rally-fuel-investor-optimism"
            ],
            [
              "HDFC Sky – Top gainers Sep 29, 2026",
              "https://hdfcsky.com/news/top-gainers-losers-september-29-2026-at-3-30-pm"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1251.9,
            "date": "2026-09-29",
            "researchPrice": 1251.9,
            "researchDate": "2026-09-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹195 cr (min ₹100 cr), price ₹1,251.9"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close above 50-day avg ₹1174.43, 50-day avg falling"
            },
            {
              "name": "Relative strength",
              "pass": false,
              "detail": "3-month return vs index -1.6 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+13.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": false,
              "detail": "+3.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.82% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.16 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.82,
            "sma20": 1175.83,
            "sma50": 1174.43,
            "sma200": 1247.99,
            "rs1m": 14.49,
            "rs3m": -1.6,
            "fromHigh52": -11.52,
            "fromLow52": 13.71,
            "avgValue20": 1954684315
          },
          "eventRisk": "Earnings on 2026-10-23, inside the holding window"
        },
        {
          "market": "IN",
          "symbol": "SUNPHARMA",
          "yahoo": "SUNPHARMA.NS",
          "name": "Sun Pharmaceutical",
          "sector": "Pharma (specialty)",
          "currency": "INR",
          "refPrice": 1865.0,
          "refDate": "2026-09-29",
          "buyLow": 1841.65,
          "buyHigh": 1872.1,
          "target": 1993.85,
          "stop": 1796.0,
          "risk": "Low",
          "thesis": "India's largest pharma company, with new specialty-drug news and three brokers' targets well above the price.",
          "reasons": [
            "Its PCSK9 inhibitor received European Commission approval. Macquarie rates it Outperform with a ₹2,150 target.",
            "The Lerodarcil licensing deal expands the innovative-medicines portfolio. 360 ONE rates it Buy with a ₹2,250 target, and Geojit (Sep 21) says Buy with ₹2,070.",
            "Q1 FY27 net profit rose 27% YoY to ₹2,895 crore, so earnings momentum is real going into late-October Q2 results."
          ],
          "data": [
            [
              "Close (Sep 29)",
              "₹1,838"
            ],
            [
              "52-week range",
              "₹1,580 – ₹2,046.90"
            ],
            [
              "Q1 FY27 profit",
              "₹2,895 cr (+27% YoY)"
            ],
            [
              "Broker targets",
              "₹2,070 / ₹2,150 / ₹2,250"
            ]
          ],
          "watch": "US formulation sales fell to $427M in Q1. If specialty growth doesn't offset that in Q2, the stock may stall.",
          "sources": [
            [
              "Business Standard – Expanding innovative portfolio may drive gains (Sep 29, 2026)",
              "https://www.business-standard.com/markets/news/expanding-innovative-portfolio-may-drive-gains-for-sun-pharma-stock-126092900957_1.html"
            ],
            [
              "BusinessToday – Pharma stocks in focus (Sep 29, 2026)",
              "https://www.businesstoday.in/markets/trending-stocks/story/pharma-stocks-sun-pharma-dr-reddys-cipla-biocon-others-in-focus-today-heres-why-558401-2026-09-29"
            ],
            [
              "Business Standard – Sun Pharma Q1 FY27 results",
              "https://www.business-standard.com/companies/quarterly-results/quarterly-results-sun-pharma-q1fy27-profit-revenue-ebitda-results-126073100858_1.html"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1865.0,
            "date": "2026-09-29",
            "researchPrice": 1838.0,
            "researchDate": "2026-09-29",
            "diffPct": -1.45,
            "original": {
              "refPrice": 1838.0,
              "refDate": "2026-09-29",
              "buyLow": 1815,
              "buyHigh": 1845,
              "target": 1965,
              "stop": 1770
            },
            "status": "adjusted"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹264 cr (min ₹100 cr), price ₹1,865.0"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close below 50-day avg ₹1909.6, 50-day avg falling"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +5.0 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+18.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.58% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.25 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.58,
            "sma20": 1865.6,
            "sma50": 1909.6,
            "sma200": 1808.83,
            "rs1m": -0.0,
            "rs3m": 5.05,
            "fromHigh52": -8.89,
            "fromLow52": 18.04,
            "avgValue20": 2636432771
          }
        },
        {
          "market": "IN",
          "symbol": "HAL",
          "yahoo": "HAL.NS",
          "name": "Hindustan Aeronautics",
          "sector": "Defence",
          "currency": "INR",
          "refPrice": 4549.3,
          "refDate": "2026-09-29",
          "buyLow": 4488.2,
          "buyHigh": 4565.9,
          "target": 4857.35,
          "stop": 4352.2,
          "risk": "Medium",
          "thesis": "The stock has pulled back about 7% while its order book, the reason it rallied, is still growing.",
          "reasons": [
            "The Defence Acquisition Council approved about ₹1.1 lakh crore of capital procurement on Sep 7, 2026. Analysts named HAL and BEL as the top beneficiaries.",
            "HAL traded at ₹5,009 after that announcement and has drifted back to ₹4,683 with the broad market, not because of anything company-specific.",
            "MOFSL rates it Buy with a ₹5,800 target, and the order book gives multi-year revenue visibility."
          ],
          "data": [
            [
              "Close (Sep 29)",
              "₹4,682.90"
            ],
            [
              "Post-DAC high (Sep 8)",
              "≈ ₹5,009"
            ],
            [
              "DAC approvals",
              "₹1.1 lakh crore"
            ],
            [
              "MOFSL target",
              "₹5,800"
            ]
          ],
          "watch": "PSU defence stocks get hit hardest when FIIs sell. If it closes below ₹4,480, the pullback has turned into a trend change.",
          "sources": [
            [
              "Business Standard – HAL, BEL top beneficiaries of ₹1.1 trn buys",
              "https://www.business-standard.com/markets/news/1-1trn-defence-buys-buoy-stocks-by-4-hal-bel-seen-as-top-beneficiaries-126090800226_1.html"
            ],
            [
              "BusinessToday – Defence targets after DAC approvals",
              "https://www.businesstoday.in/markets/stocks/story/bel-hal-bdl-shares-targets-for-defence-stocks-after-rs-1-1-lakh-crore-dac-approvals-553813-2026-09-08"
            ],
            [
              "Tickertape – HAL share price",
              "https://www.tickertape.in/stocks/hindustan-aeronautics-HIAE"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 4549.3,
            "date": "2026-09-29",
            "researchPrice": 4682.9,
            "researchDate": "2026-09-29",
            "diffPct": 2.94,
            "original": {
              "refPrice": 4682.9,
              "refDate": "2026-09-29",
              "buyLow": 4620,
              "buyHigh": 4700,
              "target": 5000,
              "stop": 4480
            },
            "status": "adjusted"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹388 cr (min ₹100 cr), price ₹4,549.3"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close below 50-day avg ₹4819.02, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +8.0 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+30.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-2.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.28% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": false,
              "detail": "R:R 1.89 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.28,
            "sma20": 4817.54,
            "sma50": 4819.02,
            "sma200": 4409.31,
            "rs1m": 0.79,
            "rs3m": 7.97,
            "fromHigh52": -11.66,
            "fromLow52": 30.76,
            "avgValue20": 3878688298
          }
        },
        {
          "market": "IN",
          "symbol": "ADANIPORTS",
          "yahoo": "ADANIPORTS.NS",
          "name": "Adani Ports & SEZ",
          "sector": "Infrastructure / Logistics",
          "currency": "INR",
          "refPrice": 1822.0,
          "refDate": "2026-09-29",
          "buyLow": 1785,
          "buyHigh": 1825,
          "target": 1945,
          "stop": 1735,
          "risk": "Medium",
          "thesis": "Record cargo volumes, with the next monthly data release due in the first days of October.",
          "reasons": [
            "August 2026 cargo was a record 50 MMT, up 19% YoY: dry cargo +25%, containers +15%.",
            "It was the #2 Nifty gainer on Sep 29 (+4.49%) and is up about 37% from its 52-week low. Brokers raised targets in September on FY27 volume and profit growth.",
            "September cargo numbers usually come out around Oct 1–3, a near-term catalyst that fits a 1-month horizon."
          ],
          "data": [
            [
              "Close (Sep 29)",
              "₹1,822 (+4.49%)"
            ],
            [
              "Aug cargo",
              "50 MMT (+19% YoY)"
            ],
            [
              "From 52-week low",
              "≈ +37%"
            ],
            [
              "Next catalyst",
              "Sep cargo data, ~Oct 1–3"
            ]
          ],
          "watch": "After a 4.5% one-day jump, don't chase. The buy zone assumes a small dip. Adani-group headlines carry extra risk of sudden drops.",
          "sources": [
            [
              "Angel One – Top gainers & losers Sep 29, 2026",
              "https://www.angelone.in/news/market-updates/top-gainers-and-losers-on-september-29-2026-adani-enterprises-and-adani-ports-gain-while-titan-drops-3"
            ],
            [
              "Business Standard – Adani Ports may outperform on FY27 volumes",
              "https://www.business-standard.com/amp/markets/news/adani-ports-may-outperform-on-volume-profit-growth-expectations-for-fy27-126092301115_1.html"
            ],
            [
              "BusinessToday – Adani Ports target upgrade",
              "https://www.businesstoday.in/markets/stocks/story/adani-ports-share-price-target-52-week-low-adani-stock-gets-target-price-upgrade-554746-2026-09-11"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1822.0,
            "date": "2026-09-29",
            "researchPrice": 1822.0,
            "researchDate": "2026-09-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹347 cr (min ₹100 cr), price ₹1,822.0"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close above 50-day avg ₹1722.62, 50-day avg falling"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +2.1 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+41.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.28% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 2.00 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.28,
            "sma20": 1754.57,
            "sma50": 1722.62,
            "sma200": 1630.33,
            "rs1m": 20.41,
            "rs3m": 2.12,
            "fromHigh52": -3.65,
            "fromLow52": 41.02,
            "avgValue20": 3465124199
          },
          "eventRisk": "Earnings on 2026-10-28, inside the holding window"
        },
        {
          "market": "IN",
          "symbol": "HINDALCO",
          "yahoo": "HINDALCO.NS",
          "name": "Hindalco Industries",
          "sector": "Metals / Aluminium",
          "currency": "INR",
          "refPrice": 955.2,
          "refDate": "2026-09-29",
          "buyLow": 945,
          "buyHigh": 960,
          "target": 1025,
          "stop": 915,
          "risk": "Medium",
          "thesis": "Aluminium prices are at a 4-year high, and the stock has pulled back 3% in a week.",
          "reasons": [
            "LME aluminium is about $3,184/t, up 21% YoY and at a 4-year high. That is direct pricing power for Hindalco's India smelters.",
            "Novelis (the US/EU rolling arm) is 'largely on track' per Ford's CFO, with output nearing full pace in Q4. CLSA sees group EBITDA doubling by FY32.",
            "The stock is up about 18% in 2026 while the Sensex fell more than 10%. Metals were one of only two green sectors on Sep 29."
          ],
          "data": [
            [
              "Close (Sep 29)",
              "₹955.20"
            ],
            [
              "52-week range",
              "₹732 – ₹1,176"
            ],
            [
              "LME aluminium",
              "≈ $3,184/t (+21% YoY)"
            ],
            [
              "2026 YTD",
              "≈ +18% (vs Sensex -13%)"
            ]
          ],
          "watch": "Metal stocks follow China demand news. A global risk-off move could hit it despite strong aluminium prices.",
          "sources": [
            [
              "5paisa – Hindalco closes at ₹955.20 (Sep 29, 2026)",
              "https://www.5paisa.com/blog/hindalco-industries-stock-update-29-sep-26"
            ],
            [
              "Business Standard – Hindalco up on Novelis, Oswego restart",
              "https://www.business-standard.com/markets/news/hindalco-share-price-novelis-q4-results-oswego-restart-brokerage-outlook-126052000342_1.html"
            ],
            [
              "Paterson – Pharma & metals lead September sector ranks",
              "https://patersoncapital.com/pharma-ipos-and-metals-lead-septembers-sector-rankings/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 955.2,
            "date": "2026-09-29",
            "researchPrice": 955.2,
            "researchDate": "2026-09-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹326 cr (min ₹100 cr), price ₹955.2"
            },
            {
              "name": "Trend",
              "pass": false,
              "detail": "close below 50-day avg ₹1005.21, 50-day avg rising"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "3-month return vs index +6.0 pts"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+28.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "-1.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.24% of price (max 6.0% for monthly)"
            },
            {
              "name": "Reward vs risk",
              "pass": false,
              "detail": "R:R 1.93 (min 2.0)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.24,
            "sma20": 988.81,
            "sma50": 1005.21,
            "sma200": 981.41,
            "rs1m": 0.11,
            "rs3m": 6.0,
            "fromHigh52": -18.78,
            "fromLow52": 28.24,
            "avgValue20": 3256321606
          }
        }
      ],
      "marketSources": [
        [
          "Business Standard – Sensex/Nifty close, Sep 29, 2026",
          "https://www.business-standard.com/markets/news/stock-market-live-updates-september-29-sensex-today-nifty50-gift-nifty-crude-oil-price-ipo-today-126092900092_1.html"
        ],
        [
          "INDmoney – Nifty falls as midcaps slide; pharma & metals rise",
          "https://www.indmoney.com/blog/stocks/nifty-recovers-from-lows-midcaps-lag-september-29-2026"
        ],
        [
          "Yahoo Finance – Stock market news for Sep 29, 2026",
          "https://finance.yahoo.com/markets/stocks/articles/stock-market-news-sep-29-083000758.html"
        ],
        [
          "ChartRow – S&P 500 sector performance 2026",
          "https://chartrow.com/sp500/sector-performance"
        ]
      ],
      "superseded": {
        "by": "2026-10-01-monthly",
        "reason": "Replaced on 30 Sep 2026 after the stock-selection review: prices were checked against official exchange closes, and several picks failed the new rule checks (trend, relative strength, falling-knife, earnings-risk) in CRITERIA.md."
      }
    }
  ]
};
