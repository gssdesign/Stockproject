// Source of truth for every batch of picks, newest first.
// scripts/update_prices.py parses the object assigned to window.PICKS as JSON,
// so keep it valid JSON: double quotes, no trailing commas, no comments inside.
window.PICKS = {
  "batches": [
    {
      "id": "2027-01-01-monthly",
      "horizon": "monthly",
      "date": "2027-01-01",
      "horizonDays": 30,
      "expires": "2027-01-31",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7265.61,
          "summary": "Risk-off: the S&P 500 closed at 7,265.61 on 2026-12-31 (-0.9%), below its falling 50-day (7,378) and 200-day (7,405) averages, ending 2026 up about 6%. No picks this month: 40 stocks pass every monthly check, but none had a dated catalyst inside the 30-day window or within the last 21 days that we could confirm from three reputable, fresh sources (the analyst calls found were older, undated or from aggregator sites), and the list is never padded. The last monthly list (23 Nov) was stopped out on 4 of 5 picks, so the bar stays high. Q4 earnings season starts mid-January (Regeneron reports 29 Jan)."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25309.9,
          "summary": "Risk-on: the Nifty 50 closed at 25,309.90 on 2026-12-31 (+0.9%), above its rising 50-day (24,938) and 200-day (24,033) averages but below its 20-day (25,629). No picks this month: no stock that passes every monthly check had a fresh, dated catalyst confirmed by three reputable sources (Q3 FY27 results and bank business updates are not out yet), and the list is never padded. Analysts flag a cautious start to 2027 as Brent rises."
        }
      },
      "picks": [],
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
          "Business Standard – Nifty50: analysts flag a cautious start to New Year 2027 as Brent soars",
          "https://www.business-standard.com/markets/news/nifty50-analysts-flag-a-cautious-start-to-new-year-2027-as-brent-soars-127010100067_1.html"
        ],
        [
          "CNN – Wall Street just had its worst year since 2022 (31 Dec 2026)",
          "https://www.cnn.com/2026/12/31/investing/us-stock-market-2026"
        ]
      ]
    },
    {
      "id": "2027-01-01-daily",
      "horizon": "daily",
      "date": "2027-01-01",
      "horizonDays": 1,
      "expires": "2027-01-01",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7265.61,
          "closed": true,
          "summary": "Risk-off: the S&P 500 closed at 7,265.61 on 2026-12-31 (-0.9%). The exchange is closed today for a holiday, so there is no list."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25309.9,
          "summary": "Risk-on: the Nifty 50 closed at 25,309.90 on 2026-12-31 (+0.9%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 13080.0,
          "refDate": "2026-12-31",
          "buyLow": 12953.5,
          "buyHigh": 13143.25,
          "target": 13522.8,
          "stop": 12732.1,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 26 pts more than the Nifty 50 over 3 months, 2% off its 52-week high, -1.6% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +25.9 pts vs the Nifty 50 over 3 months, rising 50-day average (₹11,514.24), -1.6% from its 52-week high.",
            "Pullback: closed -1.6% on 2026-12-31 at ₹13,080.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.7 ATR above its 20-day average (₹12,845.35), not stretched. Typical daily move 2.4%."
          ],
          "data": [
            [
              "Close (12/31)",
              "₹13,080.00"
            ],
            [
              "3-month vs index",
              "+25.9 pts"
            ],
            [
              "Yesterday",
              "-1.6%"
            ],
            [
              "vs 20-day avg",
              "+0.7 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories Ltd. (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 13080.0,
            "date": "2026-12-31",
            "researchPrice": 13080.0,
            "researchDate": "2026-12-31",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹783 cr (min ₹100 cr), price ₹13,080.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12845.35"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+131.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.42% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.42,
            "sma20": 12845.35,
            "sma50": 11514.24,
            "sma200": 8492.48,
            "rs1m": 10.05,
            "rs3m": 25.86,
            "fromHigh52": -1.64,
            "fromLow52": 131.61,
            "avgValue20": 7833747076,
            "extAtr": 0.74
          }
        },
        {
          "market": "IN",
          "symbol": "AUROPHARMA",
          "yahoo": "AUROPHARMA.NS",
          "name": "Aurobindo Pharma Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 1922.6,
          "refDate": "2026-12-31",
          "buyLow": 1906.5,
          "buyHigh": 1930.65,
          "target": 1979.05,
          "stop": 1878.25,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 2 pts more than the Nifty 50 over 3 months, 3% off its 52-week high, -1.3% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +2.2 pts vs the Nifty 50 over 3 months, rising 50-day average (₹1,813.12), -2.8% from its 52-week high.",
            "Pullback: closed -1.3% on 2026-12-31 at ₹1,922.60; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.2 ATR above its 20-day average (₹1,915.82), not stretched. Typical daily move 2.1%."
          ],
          "data": [
            [
              "Close (12/31)",
              "₹1,922.60"
            ],
            [
              "3-month vs index",
              "+2.2 pts"
            ],
            [
              "Yesterday",
              "-1.3%"
            ],
            [
              "vs 20-day avg",
              "+0.2 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Aurobindo Pharma Ltd. (AUROPHARMA.NS) quote",
              "https://finance.yahoo.com/quote/AUROPHARMA.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1922.6,
            "date": "2026-12-31",
            "researchPrice": 1922.6,
            "researchDate": "2026-12-31",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹239 cr (min ₹100 cr), price ₹1,922.6"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1915.82"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+73.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.1% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.1,
            "sma20": 1915.82,
            "sma50": 1813.12,
            "sma200": 1596.15,
            "rs1m": 6.06,
            "rs3m": 2.16,
            "fromHigh52": -2.8,
            "fromLow52": 73.83,
            "avgValue20": 2392838317,
            "extAtr": 0.17
          }
        },
        {
          "market": "IN",
          "symbol": "GROWW",
          "yahoo": "GROWW.NS",
          "name": "Billionbrains Garage Ventures Ltd.",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 249.0,
          "refDate": "2026-12-31",
          "buyLow": 245.85,
          "buyHigh": 250.55,
          "target": 260.0,
          "stop": 240.35,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 25 pts more than the Nifty 50 over 3 months, 2% off its 52-week high, -1.9% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +24.7 pts vs the Nifty 50 over 3 months, rising 50-day average (₹221.96), -1.9% from its 52-week high.",
            "Pullback: closed -1.9% on 2026-12-31 at ₹249.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 1.2 ATR above its 20-day average (₹239.23), stretched (the score penalises this). Typical daily move 3.2%."
          ],
          "data": [
            [
              "Close (12/31)",
              "₹249.00"
            ],
            [
              "3-month vs index",
              "+24.7 pts"
            ],
            [
              "Yesterday",
              "-1.9%"
            ],
            [
              "vs 20-day avg",
              "+1.2 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Billionbrains Garage Ventures Ltd. (GROWW.NS) quote",
              "https://finance.yahoo.com/quote/GROWW.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 249.0,
            "date": "2026-12-31",
            "researchPrice": 249.0,
            "researchDate": "2026-12-31",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹571 cr (min ₹100 cr), price ₹249.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹239.23"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +12.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+70.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.16% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.16,
            "sma20": 239.23,
            "sma50": 221.96,
            "sma200": 199.77,
            "rs1m": 12.58,
            "rs3m": 24.68,
            "fromHigh52": -1.92,
            "fromLow52": 70.55,
            "avgValue20": 5708461664,
            "extAtr": 1.24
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
        ]
      ]
    },
    {
      "id": "2026-12-31-daily",
      "horizon": "daily",
      "date": "2026-12-31",
      "horizonDays": 1,
      "expires": "2026-12-31",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7331.44,
          "summary": "Risk-off: the S&P 500 closed at 7,331.44 on 2026-12-30 (-0.8%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25078.65,
          "summary": "Risk-on: the Nifty 50 closed at 25,078.65 on 2026-12-30 (-0.8%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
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
          "refPrice": 197.14,
          "refDate": "2026-12-30",
          "buyLow": 196.84,
          "buyHigh": 197.29,
          "target": 200.02,
          "stop": 195.09,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 45 pts more than the S&P 500 over 3 months, 0% off its 52-week high, -0.0% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +44.7 pts vs the S&P 500 over 3 months, rising 50-day average ($195.83), -0.1% from its 52-week high.",
            "Pullback: closed -0.0% on 2026-12-30 at $197.14; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.7 ATR above its 20-day average ($196.58), not stretched. Typical daily move 0.4%."
          ],
          "data": [
            [
              "Close (12/30)",
              "$197.14"
            ],
            [
              "3-month vs index",
              "+44.7 pts"
            ],
            [
              "Yesterday",
              "-0.0%"
            ],
            [
              "vs 20-day avg",
              "+0.7 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – PTC Inc. (PTC) quote",
              "https://finance.yahoo.com/quote/PTC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 197.14,
            "date": "2026-12-30",
            "researchPrice": 197.14,
            "researchDate": "2026-12-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $234M (min $50M), price $197.14"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $196.58"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+81.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 0.38% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 0.38,
            "sma20": 196.58,
            "sma50": 195.83,
            "sma200": 154.85,
            "rs1m": 0.5,
            "rs3m": 44.69,
            "fromHigh52": -0.05,
            "fromLow52": 81.7,
            "avgValue20": 234248465,
            "extAtr": 0.74
          }
        },
        {
          "market": "US",
          "symbol": "REGN",
          "yahoo": "REGN",
          "name": "Regeneron Pharmaceuticals",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 1038.25,
          "refDate": "2026-12-30",
          "buyLow": 1029.06,
          "buyHigh": 1042.84,
          "target": 1070.4,
          "stop": 1012.99,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 41 pts more than the S&P 500 over 3 months, 3% off its 52-week high, -0.9% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +41.1 pts vs the S&P 500 over 3 months, rising 50-day average ($959.83), -2.8% from its 52-week high.",
            "Pullback: closed -0.9% on 2026-12-30 at $1,038.25; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.3 ATR above its 20-day average ($1,032.28), not stretched. Typical daily move 2.2%."
          ],
          "data": [
            [
              "Close (12/30)",
              "$1,038.25"
            ],
            [
              "3-month vs index",
              "+41.1 pts"
            ],
            [
              "Yesterday",
              "-0.9%"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Regeneron Pharmaceuticals (REGN) quote",
              "https://finance.yahoo.com/quote/REGN/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1038.25,
            "date": "2026-12-30",
            "researchPrice": 1038.25,
            "researchDate": "2026-12-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $799M (min $50M), price $1,038.25"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $1032.28"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+75.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.21% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.21,
            "sma20": 1032.28,
            "sma50": 959.83,
            "sma200": 783.01,
            "rs1m": 7.26,
            "rs3m": 41.1,
            "fromHigh52": -2.79,
            "fromLow52": 75.52,
            "avgValue20": 798614779,
            "extAtr": 0.26
          }
        },
        {
          "market": "US",
          "symbol": "LH",
          "yahoo": "LH",
          "name": "Labcorp",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 381.76,
          "refDate": "2026-12-30",
          "buyLow": 379.31,
          "buyHigh": 382.98,
          "target": 390.33,
          "stop": 375.03,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 28 pts more than the S&P 500 over 3 months, 2% off its 52-week high, -0.6% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +28.1 pts vs the S&P 500 over 3 months, rising 50-day average ($368.19), -1.8% from its 52-week high.",
            "Pullback: closed -0.6% on 2026-12-30 at $381.76; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.2 ATR above its 20-day average ($380.51), not stretched. Typical daily move 1.6%."
          ],
          "data": [
            [
              "Close (12/30)",
              "$381.76"
            ],
            [
              "3-month vs index",
              "+28.1 pts"
            ],
            [
              "Yesterday",
              "-0.6%"
            ],
            [
              "vs 20-day avg",
              "+0.2 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Labcorp (LH) quote",
              "https://finance.yahoo.com/quote/LH/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 381.76,
            "date": "2026-12-30",
            "researchPrice": 381.76,
            "researchDate": "2026-12-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $225M (min $50M), price $381.76"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $380.51"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+55.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.6% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.6,
            "sma20": 380.51,
            "sma50": 368.19,
            "sma200": 307.8,
            "rs1m": 3.24,
            "rs3m": 28.08,
            "fromHigh52": -1.81,
            "fromLow52": 55.82,
            "avgValue20": 225461633,
            "extAtr": 0.2
          }
        },
        {
          "market": "IN",
          "symbol": "360ONE",
          "yahoo": "360ONE.NS",
          "name": "360 ONE WAM Ltd.",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1264.0,
          "refDate": "2026-12-30",
          "buyLow": 1249.6,
          "buyHigh": 1271.2,
          "target": 1314.45,
          "stop": 1224.35,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 9 pts more than the Nifty 50 over 3 months, 4% off its 52-week high, -2.4% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +9.4 pts vs the Nifty 50 over 3 months, rising 50-day average (₹1,172.69), -3.8% from its 52-week high.",
            "Pullback: closed -2.4% on 2026-12-30 at ₹1,264.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.3 ATR above its 20-day average (₹1,254.55), not stretched. Typical daily move 2.9%."
          ],
          "data": [
            [
              "Close (12/30)",
              "₹1,264.00"
            ],
            [
              "3-month vs index",
              "+9.4 pts"
            ],
            [
              "Yesterday",
              "-2.4%"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – 360 ONE WAM Ltd. (360ONE.NS) quote",
              "https://finance.yahoo.com/quote/360ONE.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1264.0,
            "date": "2026-12-30",
            "researchPrice": 1264.0,
            "researchDate": "2026-12-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹105 cr (min ₹100 cr), price ₹1,264.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1254.55"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +5.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+39.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.85% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.85,
            "sma20": 1254.55,
            "sma50": 1172.69,
            "sma200": 1111.65,
            "rs1m": 5.22,
            "rs3m": 9.42,
            "fromHigh52": -3.75,
            "fromLow52": 39.51,
            "avgValue20": 1049581767,
            "extAtr": 0.26
          }
        },
        {
          "market": "IN",
          "symbol": "EICHERMOT",
          "yahoo": "EICHERMOT.NS",
          "name": "Eicher Motors Ltd.",
          "sector": "Automobile and Auto Components",
          "currency": "INR",
          "refPrice": 8362.5,
          "refDate": "2026-12-30",
          "buyLow": 8298.2,
          "buyHigh": 8394.65,
          "target": 8587.45,
          "stop": 8185.75,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 5 pts more than the Nifty 50 over 3 months, 2% off its 52-week high, -0.5% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +5.2 pts vs the Nifty 50 over 3 months, rising 50-day average (₹7,882.89), -2.0% from its 52-week high.",
            "Pullback: closed -0.5% on 2026-12-30 at ₹8,362.50; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.3 ATR above its 20-day average (₹8,308.08), not stretched. Typical daily move 1.9%."
          ],
          "data": [
            [
              "Close (12/30)",
              "₹8,362.50"
            ],
            [
              "3-month vs index",
              "+5.2 pts"
            ],
            [
              "Yesterday",
              "-0.5%"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Eicher Motors Ltd. (EICHERMOT.NS) quote",
              "https://finance.yahoo.com/quote/EICHERMOT.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 8362.5,
            "date": "2026-12-30",
            "researchPrice": 8362.5,
            "researchDate": "2026-12-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹287 cr (min ₹100 cr), price ₹8,362.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹8308.08"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+29.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.92% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.92,
            "sma20": 8308.08,
            "sma50": 7882.89,
            "sma200": 7499.36,
            "rs1m": 7.72,
            "rs3m": 5.24,
            "fromHigh52": -1.96,
            "fromLow52": 29.81,
            "avgValue20": 2870996231,
            "extAtr": 0.34
          }
        },
        {
          "market": "IN",
          "symbol": "INDHOTEL",
          "yahoo": "INDHOTEL.NS",
          "name": "Indian Hotels Co. Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 907.0,
          "refDate": "2026-12-30",
          "buyLow": 897.25,
          "buyHigh": 911.9,
          "target": 941.2,
          "stop": 880.1,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 16 pts more than the Nifty 50 over 3 months, 3% off its 52-week high, -0.4% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +16.4 pts vs the Nifty 50 over 3 months, rising 50-day average (₹872.74), -2.9% from its 52-week high.",
            "Pullback: closed -0.4% on 2026-12-30 at ₹907.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.1 ATR above its 20-day average (₹904.37), not stretched. Typical daily move 2.7%."
          ],
          "data": [
            [
              "Close (12/30)",
              "₹907.00"
            ],
            [
              "3-month vs index",
              "+16.4 pts"
            ],
            [
              "Yesterday",
              "-0.4%"
            ],
            [
              "vs 20-day avg",
              "+0.1 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Indian Hotels Co. Ltd. (INDHOTEL.NS) quote",
              "https://finance.yahoo.com/quote/INDHOTEL.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 907.0,
            "date": "2026-12-30",
            "researchPrice": 907.0,
            "researchDate": "2026-12-30",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹318 cr (min ₹100 cr), price ₹907.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹904.37"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +5.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+60.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.69% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.69,
            "sma20": 904.37,
            "sma50": 872.74,
            "sma200": 735.1,
            "rs1m": 5.52,
            "rs3m": 16.41,
            "fromHigh52": -2.9,
            "fromLow52": 60.53,
            "avgValue20": 3176313691,
            "extAtr": 0.11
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
        ]
      ]
    },
    {
      "id": "2026-12-30-daily",
      "horizon": "daily",
      "date": "2026-12-30",
      "horizonDays": 1,
      "expires": "2026-12-30",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7393.4,
          "summary": "Risk-off: the S&P 500 closed at 7,393.40 on 2026-12-29 (-0.3%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site.",
          "chartSkipped": {
            "REGN": "would be a third pick from Health Care (2-per-sector cap)"
          }
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25274.85,
          "summary": "Risk-on: the Nifty 50 closed at 25,274.85 on 2026-12-29 (-0.5%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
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
          "refPrice": 729.25,
          "refDate": "2026-12-29",
          "buyLow": 723.36,
          "buyHigh": 732.2,
          "target": 749.88,
          "stop": 713.04,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 40 pts more than the S&P 500 over 3 months, 1% off its 52-week high, -0.1% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +40.3 pts vs the S&P 500 over 3 months, rising 50-day average ($676.15), -0.8% from its 52-week high.",
            "Pullback: closed -0.1% on 2026-12-29 at $729.25; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 1.0 ATR above its 20-day average ($715.11), not stretched. Typical daily move 2.0%."
          ],
          "data": [
            [
              "Close (12/29)",
              "$729.25"
            ],
            [
              "3-month vs index",
              "+40.3 pts"
            ],
            [
              "Yesterday",
              "-0.1%"
            ],
            [
              "vs 20-day avg",
              "+1.0 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Idexx Laboratories (IDXX) quote",
              "https://finance.yahoo.com/quote/IDXX/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 729.25,
            "date": "2026-12-29",
            "researchPrice": 729.25,
            "researchDate": "2026-12-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $322M (min $50M), price $729.25"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $715.11"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+45.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.0 ATR from 20-day avg (max +3.0)"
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
            "sma20": 715.11,
            "sma50": 676.15,
            "sma200": 584.16,
            "rs1m": 0.08,
            "rs3m": 40.33,
            "fromHigh52": -0.78,
            "fromLow52": 45.67,
            "avgValue20": 321684208,
            "extAtr": 0.96
          }
        },
        {
          "market": "US",
          "symbol": "LH",
          "yahoo": "LH",
          "name": "Labcorp",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 384.04,
          "refDate": "2026-12-29",
          "buyLow": 381.52,
          "buyHigh": 385.3,
          "target": 392.86,
          "stop": 377.11,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 28 pts more than the S&P 500 over 3 months, 1% off its 52-week high, +0.4% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +28.0 pts vs the S&P 500 over 3 months, rising 50-day average ($366.93), -1.2% from its 52-week high.",
            "Not chasing: closed +0.4% on 2026-12-29 at $384.04, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.6 ATR above its 20-day average ($380.02), not stretched. Typical daily move 1.6%."
          ],
          "data": [
            [
              "Close (12/29)",
              "$384.04"
            ],
            [
              "3-month vs index",
              "+28.0 pts"
            ],
            [
              "Yesterday",
              "+0.4%"
            ],
            [
              "vs 20-day avg",
              "+0.6 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Labcorp (LH) quote",
              "https://finance.yahoo.com/quote/LH/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 384.04,
            "date": "2026-12-29",
            "researchPrice": 384.04,
            "researchDate": "2026-12-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $230M (min $50M), price $384.04"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $380.02"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+56.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.64% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.64,
            "sma20": 380.02,
            "sma50": 366.93,
            "sma200": 307.23,
            "rs1m": 2.37,
            "rs3m": 27.98,
            "fromHigh52": -1.23,
            "fromLow52": 56.75,
            "avgValue20": 229926084,
            "extAtr": 0.64
          }
        },
        {
          "market": "US",
          "symbol": "CBOE",
          "yahoo": "CBOE",
          "name": "Cboe Global Markets",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 379.87,
          "refDate": "2026-12-29",
          "buyLow": 376.08,
          "buyHigh": 381.77,
          "target": 393.15,
          "stop": 369.43,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 49 pts more than the S&P 500 over 3 months, 3% off its 52-week high, +1.2% yesterday (ranked #4 by the pullback score).",
          "reasons": [
            "Leader: +48.8 pts vs the S&P 500 over 3 months, rising 50-day average ($357.51), -2.9% from its 52-week high.",
            "Not chasing: closed +1.2% on 2026-12-29 at $379.87, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.7 ATR above its 20-day average ($372.97), not stretched. Typical daily move 2.5%."
          ],
          "data": [
            [
              "Close (12/29)",
              "$379.87"
            ],
            [
              "3-month vs index",
              "+48.8 pts"
            ],
            [
              "Yesterday",
              "+1.2%"
            ],
            [
              "vs 20-day avg",
              "+0.7 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Cboe Global Markets (CBOE) quote",
              "https://finance.yahoo.com/quote/CBOE/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 379.87,
            "date": "2026-12-29",
            "researchPrice": 379.87,
            "researchDate": "2026-12-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $306M (min $50M), price $379.87"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $372.97"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+67.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.5% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.5,
            "sma20": 372.97,
            "sma50": 357.51,
            "sma200": 309.4,
            "rs1m": 6.88,
            "rs3m": 48.75,
            "fromHigh52": -2.94,
            "fromLow52": 67.23,
            "avgValue20": 306497612,
            "extAtr": 0.73
          }
        },
        {
          "market": "IN",
          "symbol": "EICHERMOT",
          "yahoo": "EICHERMOT.NS",
          "name": "Eicher Motors Ltd.",
          "sector": "Automobile and Auto Components",
          "currency": "INR",
          "refPrice": 8400.0,
          "refDate": "2026-12-29",
          "buyLow": 8335.75,
          "buyHigh": 8432.15,
          "target": 8624.9,
          "stop": 8223.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 5 pts more than the Nifty 50 over 3 months, 2% off its 52-week high, -0.5% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +4.9 pts vs the Nifty 50 over 3 months, rising 50-day average (₹7,860.14), -1.5% from its 52-week high.",
            "Pullback: closed -0.5% on 2026-12-29 at ₹8,400.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.7 ATR above its 20-day average (₹8,293.45), not stretched. Typical daily move 1.9%."
          ],
          "data": [
            [
              "Close (12/29)",
              "₹8,400.00"
            ],
            [
              "3-month vs index",
              "+4.9 pts"
            ],
            [
              "Yesterday",
              "-0.5%"
            ],
            [
              "vs 20-day avg",
              "+0.7 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Eicher Motors Ltd. (EICHERMOT.NS) quote",
              "https://finance.yahoo.com/quote/EICHERMOT.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 8400.0,
            "date": "2026-12-29",
            "researchPrice": 8400.0,
            "researchDate": "2026-12-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹312 cr (min ₹100 cr), price ₹8,400.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹8293.45"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+30.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.91% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.91,
            "sma20": 8293.45,
            "sma50": 7860.14,
            "sma200": 7495.65,
            "rs1m": 6.25,
            "rs3m": 4.87,
            "fromHigh52": -1.52,
            "fromLow52": 30.39,
            "avgValue20": 3116474727,
            "extAtr": 0.66
          }
        },
        {
          "market": "IN",
          "symbol": "M&M",
          "yahoo": "M&M.NS",
          "name": "Mahindra & Mahindra Ltd.",
          "sector": "Automobile and Auto Components",
          "currency": "INR",
          "refPrice": 3457.2,
          "refDate": "2026-12-29",
          "buyLow": 3427.6,
          "buyHigh": 3472.0,
          "target": 3560.8,
          "stop": 3375.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 6 pts more than the Nifty 50 over 3 months, 10% off its 52-week high, +0.1% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +6.3 pts vs the Nifty 50 over 3 months, rising 50-day average (₹3,276.08), -10.0% from its 52-week high.",
            "Not chasing: closed +0.1% on 2026-12-29 at ₹3,457.20, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.1 ATR above its 20-day average (₹3,448.09), not stretched. Typical daily move 2.1%."
          ],
          "data": [
            [
              "Close (12/29)",
              "₹3,457.20"
            ],
            [
              "3-month vs index",
              "+6.3 pts"
            ],
            [
              "Yesterday",
              "+0.1%"
            ],
            [
              "vs 20-day avg",
              "+0.1 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Mahindra & Mahindra Ltd. (M&M.NS) quote",
              "https://finance.yahoo.com/quote/M&M.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 3457.2,
            "date": "2026-12-29",
            "researchPrice": 3457.2,
            "researchDate": "2026-12-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹581 cr (min ₹100 cr), price ₹3,457.2"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹3448.09"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +1.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+26.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.14% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.14,
            "sma20": 3448.09,
            "sma50": 3276.08,
            "sma200": 3176.29,
            "rs1m": 1.51,
            "rs3m": 6.32,
            "fromHigh52": -9.97,
            "fromLow52": 25.98,
            "avgValue20": 5806994117,
            "extAtr": 0.12
          }
        },
        {
          "market": "IN",
          "symbol": "INDHOTEL",
          "yahoo": "INDHOTEL.NS",
          "name": "Indian Hotels Co. Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 911.0,
          "refDate": "2026-12-29",
          "buyLow": 901.2,
          "buyHigh": 915.9,
          "target": 945.25,
          "stop": 884.1,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 15 pts more than the Nifty 50 over 3 months, 2% off its 52-week high, +1.2% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +15.4 pts vs the Nifty 50 over 3 months, rising 50-day average (₹869.43), -2.5% from its 52-week high.",
            "Not chasing: closed +1.2% on 2026-12-29 at ₹911.00, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.2 ATR above its 20-day average (₹904.92), not stretched. Typical daily move 2.7%."
          ],
          "data": [
            [
              "Close (12/29)",
              "₹911.00"
            ],
            [
              "3-month vs index",
              "+15.4 pts"
            ],
            [
              "Yesterday",
              "+1.2%"
            ],
            [
              "vs 20-day avg",
              "+0.2 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Indian Hotels Co. Ltd. (INDHOTEL.NS) quote",
              "https://finance.yahoo.com/quote/INDHOTEL.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 911.0,
            "date": "2026-12-29",
            "researchPrice": 911.0,
            "researchDate": "2026-12-29",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹267 cr (min ₹100 cr), price ₹911.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹904.92"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+61.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.69% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.69,
            "sma20": 904.92,
            "sma50": 869.43,
            "sma200": 733.68,
            "rs1m": 4.26,
            "rs3m": 15.41,
            "fromHigh52": -2.47,
            "fromLow52": 61.24,
            "avgValue20": 2667754261,
            "extAtr": 0.25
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
        ]
      ]
    },
    {
      "id": "2026-12-29-daily",
      "horizon": "daily",
      "date": "2026-12-29",
      "horizonDays": 1,
      "expires": "2026-12-29",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7418.97,
          "summary": "Neutral: the S&P 500 closed at 7,418.97 on 2026-12-28 (-0.2%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25390.65,
          "summary": "Risk-on: the Nifty 50 closed at 25,390.65 on 2026-12-28 (+0.4%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "GEN",
          "yahoo": "GEN",
          "name": "Gen Digital",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 32.56,
          "refDate": "2026-12-28",
          "buyLow": 32.17,
          "buyHigh": 32.75,
          "target": 33.91,
          "stop": 31.5,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 60 pts more than the S&P 500 over 3 months, 2% off its 52-week high, -0.8% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +59.6 pts vs the S&P 500 over 3 months, rising 50-day average ($29.62), -1.5% from its 52-week high.",
            "Pullback: closed -0.8% on 2026-12-28 at $32.56; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.9 ATR above its 20-day average ($31.64), not stretched. Typical daily move 3.0%."
          ],
          "data": [
            [
              "Close (12/28)",
              "$32.56"
            ],
            [
              "3-month vs index",
              "+59.6 pts"
            ],
            [
              "Yesterday",
              "-0.8%"
            ],
            [
              "vs 20-day avg",
              "+0.9 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Gen Digital (GEN) quote",
              "https://finance.yahoo.com/quote/GEN/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 32.56,
            "date": "2026-12-28",
            "researchPrice": 32.56,
            "researchDate": "2026-12-28",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $297M (min $50M), price $32.56"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $31.64"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+83.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.97% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.51 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.97,
            "sma20": 31.64,
            "sma50": 29.62,
            "sma200": 25.77,
            "rs1m": 4.63,
            "rs3m": 59.61,
            "fromHigh52": -1.54,
            "fromLow52": 83.13,
            "avgValue20": 296801699,
            "extAtr": 0.95
          }
        },
        {
          "market": "US",
          "symbol": "REGN",
          "yahoo": "REGN",
          "name": "Regeneron Pharmaceuticals",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 1040.0,
          "refDate": "2026-12-28",
          "buyLow": 1030.57,
          "buyHigh": 1044.71,
          "target": 1072.99,
          "stop": 1014.08,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 42 pts more than the S&P 500 over 3 months, 3% off its 52-week high, -0.9% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +41.7 pts vs the S&P 500 over 3 months, rising 50-day average ($949.56), -2.6% from its 52-week high.",
            "Pullback: closed -0.9% on 2026-12-28 at $1,040.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.6 ATR above its 20-day average ($1,025.33), not stretched. Typical daily move 2.3%."
          ],
          "data": [
            [
              "Close (12/28)",
              "$1,040.00"
            ],
            [
              "3-month vs index",
              "+41.7 pts"
            ],
            [
              "Yesterday",
              "-0.9%"
            ],
            [
              "vs 20-day avg",
              "+0.6 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Regeneron Pharmaceuticals (REGN) quote",
              "https://finance.yahoo.com/quote/REGN/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1040.0,
            "date": "2026-12-28",
            "researchPrice": 1040.0,
            "researchDate": "2026-12-28",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $838M (min $50M), price $1,040.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $1025.33"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+75.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.27% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.27,
            "sma20": 1025.33,
            "sma50": 949.56,
            "sma200": 780.09,
            "rs1m": 2.63,
            "rs3m": 41.7,
            "fromHigh52": -2.62,
            "fromLow52": 75.82,
            "avgValue20": 838073162,
            "extAtr": 0.62
          }
        },
        {
          "market": "US",
          "symbol": "CBOE",
          "yahoo": "CBOE",
          "name": "Cboe Global Markets",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 375.5,
          "refDate": "2026-12-28",
          "buyLow": 371.66,
          "buyHigh": 377.42,
          "target": 388.95,
          "stop": 364.93,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 52 pts more than the S&P 500 over 3 months, 4% off its 52-week high, +0.6% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +51.7 pts vs the S&P 500 over 3 months, rising 50-day average ($356.22), -4.0% from its 52-week high.",
            "Not chasing: closed +0.6% on 2026-12-28 at $375.50, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.4 ATR above its 20-day average ($371.91), not stretched. Typical daily move 2.6%."
          ],
          "data": [
            [
              "Close (12/28)",
              "$375.50"
            ],
            [
              "3-month vs index",
              "+51.7 pts"
            ],
            [
              "Yesterday",
              "+0.6%"
            ],
            [
              "vs 20-day avg",
              "+0.4 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Cboe Global Markets (CBOE) quote",
              "https://finance.yahoo.com/quote/CBOE/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 375.5,
            "date": "2026-12-28",
            "researchPrice": 375.5,
            "researchDate": "2026-12-28",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $326M (min $50M), price $375.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $371.91"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+65.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.56% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.56,
            "sma20": 371.91,
            "sma50": 356.22,
            "sma200": 308.95,
            "rs1m": 3.45,
            "rs3m": 51.72,
            "fromHigh52": -4.05,
            "fromLow52": 65.31,
            "avgValue20": 325807613,
            "extAtr": 0.37
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12954.0,
          "refDate": "2026-12-28",
          "buyLow": 12838.3,
          "buyHigh": 13011.85,
          "target": 13359.0,
          "stop": 12635.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 26 pts more than the Nifty 50 over 3 months, 1% off its 52-week high, +0.2% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +26.3 pts vs the Nifty 50 over 3 months, rising 50-day average (₹11,265.73), -0.7% from its 52-week high.",
            "Not chasing: closed +0.2% on 2026-12-28 at ₹12,954.00, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.9 ATR above its 20-day average (₹12,701.33), not stretched. Typical daily move 2.2%."
          ],
          "data": [
            [
              "Close (12/28)",
              "₹12,954.00"
            ],
            [
              "3-month vs index",
              "+26.3 pts"
            ],
            [
              "Yesterday",
              "+0.2%"
            ],
            [
              "vs 20-day avg",
              "+0.9 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories Ltd. (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 12954.0,
            "date": "2026-12-28",
            "researchPrice": 12954.0,
            "researchDate": "2026-12-28",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹677 cr (min ₹100 cr), price ₹12,954.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12701.33"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +13.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+129.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.23% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.23,
            "sma20": 12701.33,
            "sma50": 11265.73,
            "sma200": 8389.48,
            "rs1m": 13.28,
            "rs3m": 26.31,
            "fromHigh52": -0.66,
            "fromLow52": 129.38,
            "avgValue20": 6772511825,
            "extAtr": 0.87
          }
        },
        {
          "market": "IN",
          "symbol": "BSE",
          "yahoo": "BSE.NS",
          "name": "BSE Ltd.",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 4222.5,
          "refDate": "2026-12-28",
          "buyLow": 4173.0,
          "buyHigh": 4247.25,
          "target": 4395.85,
          "stop": 4086.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 21 pts more than the Nifty 50 over 3 months, 5% off its 52-week high, -0.7% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +20.8 pts vs the Nifty 50 over 3 months, rising 50-day average (₹3,829.19), -5.0% from its 52-week high.",
            "Pullback: closed -0.7% on 2026-12-28 at ₹4,222.50; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.8 ATR above its 20-day average (₹4,125.73), not stretched. Typical daily move 2.9%."
          ],
          "data": [
            [
              "Close (12/28)",
              "₹4,222.50"
            ],
            [
              "3-month vs index",
              "+20.8 pts"
            ],
            [
              "Yesterday",
              "-0.7%"
            ],
            [
              "vs 20-day avg",
              "+0.8 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – BSE Ltd. (BSE.NS) quote",
              "https://finance.yahoo.com/quote/BSE.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 4222.5,
            "date": "2026-12-28",
            "researchPrice": 4222.5,
            "researchDate": "2026-12-28",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹1,467 cr (min ₹100 cr), price ₹4,222.5"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹4125.73"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+66.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.8 ATR from 20-day avg (max +3.0)"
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
            "sma20": 4125.73,
            "sma50": 3829.19,
            "sma200": 3589.63,
            "rs1m": 7.73,
            "rs3m": 20.81,
            "fromHigh52": -5.04,
            "fromLow52": 66.9,
            "avgValue20": 14665488969,
            "extAtr": 0.78
          }
        },
        {
          "market": "IN",
          "symbol": "MARICO",
          "yahoo": "MARICO.NS",
          "name": "Marico Ltd.",
          "sector": "Fast Moving Consumer Goods",
          "currency": "INR",
          "refPrice": 958.4,
          "refDate": "2026-12-28",
          "buyLow": 950.9,
          "buyHigh": 962.15,
          "target": 984.65,
          "stop": 937.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 7 pts more than the Nifty 50 over 3 months, 1% off its 52-week high, +0.9% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +6.9 pts vs the Nifty 50 over 3 months, rising 50-day average (₹891.17), -1.4% from its 52-week high.",
            "Not chasing: closed +0.9% on 2026-12-28 at ₹958.40, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.7 ATR above its 20-day average (₹944.95), not stretched. Typical daily move 2.0%."
          ],
          "data": [
            [
              "Close (12/28)",
              "₹958.40"
            ],
            [
              "3-month vs index",
              "+6.9 pts"
            ],
            [
              "Yesterday",
              "+0.9%"
            ],
            [
              "vs 20-day avg",
              "+0.7 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Marico Ltd. (MARICO.NS) quote",
              "https://finance.yahoo.com/quote/MARICO.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 958.4,
            "date": "2026-12-28",
            "researchPrice": 958.4,
            "researchDate": "2026-12-28",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹167 cr (min ₹100 cr), price ₹958.4"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹944.95"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+35.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.96% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.96,
            "sma20": 944.95,
            "sma50": 891.17,
            "sma200": 832.32,
            "rs1m": 3.97,
            "rs3m": 6.86,
            "fromHigh52": -1.4,
            "fromLow52": 35.31,
            "avgValue20": 1667205858,
            "extAtr": 0.72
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
        ]
      ]
    },
    {
      "id": "2026-12-28-daily",
      "horizon": "daily",
      "date": "2026-12-28",
      "horizonDays": 1,
      "expires": "2026-12-28",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7430.93,
          "summary": "Neutral: the S&P 500 closed at 7,430.93 on 2026-12-24 (+0.7%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25280.4,
          "summary": "Risk-on: the Nifty 50 closed at 25,280.40 on 2026-12-24 (-1.0%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "CME",
          "yahoo": "CME",
          "name": "CME Group",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 321.96,
          "refDate": "2026-12-24",
          "buyLow": 319.88,
          "buyHigh": 323.0,
          "target": 329.25,
          "stop": 316.23,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 26 pts more than the S&P 500 over 3 months, 2% off its 52-week high, +0.7% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +25.8 pts vs the S&P 500 over 3 months, rising 50-day average ($309.74), -2.2% from its 52-week high.",
            "Not chasing: closed +0.7% on 2026-12-24 at $321.96, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 1.0 ATR above its 20-day average ($316.86), not stretched. Typical daily move 1.6%."
          ],
          "data": [
            [
              "Close (12/24)",
              "$321.96"
            ],
            [
              "3-month vs index",
              "+25.8 pts"
            ],
            [
              "Yesterday",
              "+0.7%"
            ],
            [
              "vs 20-day avg",
              "+1.0 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – CME Group (CME) quote",
              "https://finance.yahoo.com/quote/CME/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 321.96,
            "date": "2026-12-24",
            "researchPrice": 321.96,
            "researchDate": "2026-12-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $611M (min $50M), price $321.96"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $316.86"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+47.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.62% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.62,
            "sma20": 316.86,
            "sma50": 309.74,
            "sma200": 282.57,
            "rs1m": 0.92,
            "rs3m": 25.77,
            "fromHigh52": -2.19,
            "fromLow52": 47.48,
            "avgValue20": 610969597,
            "extAtr": 0.98
          }
        },
        {
          "market": "US",
          "symbol": "REGN",
          "yahoo": "REGN",
          "name": "Regeneron Pharmaceuticals",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 1049.51,
          "refDate": "2026-12-24",
          "buyLow": 1039.84,
          "buyHigh": 1054.34,
          "target": 1083.36,
          "stop": 1022.92,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 37 pts more than the S&P 500 over 3 months, 2% off its 52-week high, +0.6% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +37.2 pts vs the S&P 500 over 3 months, rising 50-day average ($944.69), -1.7% from its 52-week high.",
            "Not chasing: closed +0.6% on 2026-12-24 at $1,049.51, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 1.1 ATR above its 20-day average ($1,022.94), stretched (the score penalises this). Typical daily move 2.3%."
          ],
          "data": [
            [
              "Close (12/24)",
              "$1,049.51"
            ],
            [
              "3-month vs index",
              "+37.2 pts"
            ],
            [
              "Yesterday",
              "+0.6%"
            ],
            [
              "vs 20-day avg",
              "+1.1 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Regeneron Pharmaceuticals (REGN) quote",
              "https://finance.yahoo.com/quote/REGN/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1049.51,
            "date": "2026-12-24",
            "researchPrice": 1049.51,
            "researchDate": "2026-12-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $828M (min $50M), price $1,049.51"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $1022.94"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+77.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.3% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.3,
            "sma20": 1022.94,
            "sma50": 944.69,
            "sma200": 778.62,
            "rs1m": 3.13,
            "rs3m": 37.22,
            "fromHigh52": -1.73,
            "fromLow52": 77.43,
            "avgValue20": 827951935,
            "extAtr": 1.1
          }
        },
        {
          "market": "US",
          "symbol": "MSI",
          "yahoo": "MSI",
          "name": "Motorola Solutions",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 568.7,
          "refDate": "2026-12-24",
          "buyLow": 564.44,
          "buyHigh": 570.83,
          "target": 583.6,
          "stop": 557.0,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 29 pts more than the S&P 500 over 3 months, 1% off its 52-week high, +0.7% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +28.5 pts vs the S&P 500 over 3 months, rising 50-day average ($523.70), -1.0% from its 52-week high.",
            "Not chasing: closed +0.7% on 2026-12-24 at $568.70, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 1.3 ATR above its 20-day average ($554.64), stretched (the score penalises this). Typical daily move 1.9%."
          ],
          "data": [
            [
              "Close (12/24)",
              "$568.70"
            ],
            [
              "3-month vs index",
              "+28.5 pts"
            ],
            [
              "Yesterday",
              "+0.7%"
            ],
            [
              "vs 20-day avg",
              "+1.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Motorola Solutions (MSI) quote",
              "https://finance.yahoo.com/quote/MSI/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 568.7,
            "date": "2026-12-24",
            "researchPrice": 568.7,
            "researchDate": "2026-12-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $612M (min $50M), price $568.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $554.64"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+51.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.87% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.87,
            "sma20": 554.64,
            "sma50": 523.7,
            "sma200": 459.03,
            "rs1m": 4.1,
            "rs3m": 28.51,
            "fromHigh52": -1.01,
            "fromLow52": 51.65,
            "avgValue20": 612357299,
            "extAtr": 1.32
          }
        },
        {
          "market": "IN",
          "symbol": "MARICO",
          "yahoo": "MARICO.NS",
          "name": "Marico Ltd.",
          "sector": "Fast Moving Consumer Goods",
          "currency": "INR",
          "refPrice": 950.0,
          "refDate": "2026-12-24",
          "buyLow": 942.35,
          "buyHigh": 953.85,
          "target": 976.85,
          "stop": 928.9,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 6 pts more than the Nifty 50 over 3 months, 2% off its 52-week high, -1.2% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +6.1 pts vs the Nifty 50 over 3 months, rising 50-day average (₹887.65), -2.3% from its 52-week high.",
            "Pullback: closed -1.2% on 2026-12-24 at ₹950.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.4 ATR above its 20-day average (₹943.14), not stretched. Typical daily move 2.0%."
          ],
          "data": [
            [
              "Close (12/24)",
              "₹950.00"
            ],
            [
              "3-month vs index",
              "+6.1 pts"
            ],
            [
              "Yesterday",
              "-1.2%"
            ],
            [
              "vs 20-day avg",
              "+0.4 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Marico Ltd. (MARICO.NS) quote",
              "https://finance.yahoo.com/quote/MARICO.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 950.0,
            "date": "2026-12-24",
            "researchPrice": 950.0,
            "researchDate": "2026-12-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹167 cr (min ₹100 cr), price ₹950.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹943.14"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+34.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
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
            "sma20": 943.14,
            "sma50": 887.65,
            "sma200": 831.38,
            "rs1m": 3.67,
            "rs3m": 6.1,
            "fromHigh52": -2.26,
            "fromLow52": 34.12,
            "avgValue20": 1672608730,
            "extAtr": 0.36
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12929.0,
          "refDate": "2026-12-24",
          "buyLow": 12811.65,
          "buyHigh": 12987.7,
          "target": 13339.75,
          "stop": 12606.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 30 pts more than the Nifty 50 over 3 months, 1% off its 52-week high, +0.3% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +29.9 pts vs the Nifty 50 over 3 months, rising 50-day average (₹11,192.35), -0.8% from its 52-week high.",
            "Not chasing: closed +0.3% on 2026-12-24 at ₹12,929.00, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 1.0 ATR above its 20-day average (₹12,631.62), stretched (the score penalises this). Typical daily move 2.3%."
          ],
          "data": [
            [
              "Close (12/24)",
              "₹12,929.00"
            ],
            [
              "3-month vs index",
              "+29.9 pts"
            ],
            [
              "Yesterday",
              "+0.3%"
            ],
            [
              "vs 20-day avg",
              "+1.0 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories Ltd. (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 12929.0,
            "date": "2026-12-24",
            "researchPrice": 12929.0,
            "researchDate": "2026-12-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹680 cr (min ₹100 cr), price ₹12,929.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12631.62"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +12.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+128.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.27% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.27,
            "sma20": 12631.62,
            "sma50": 11192.35,
            "sma200": 8356.29,
            "rs1m": 12.44,
            "rs3m": 29.89,
            "fromHigh52": -0.85,
            "fromLow52": 128.93,
            "avgValue20": 6797794871,
            "extAtr": 1.01
          }
        },
        {
          "market": "IN",
          "symbol": "LT",
          "yahoo": "LT.NS",
          "name": "Larsen & Toubro Ltd.",
          "sector": "Construction",
          "currency": "INR",
          "refPrice": 4220.0,
          "refDate": "2026-12-24",
          "buyLow": 4190.6,
          "buyHigh": 4234.7,
          "target": 4322.8,
          "stop": 4139.2,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 1 pts more than the Nifty 50 over 3 months, 5% off its 52-week high, -1.5% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +0.8 pts vs the Nifty 50 over 3 months, rising 50-day average (₹4,037.77), -5.0% from its 52-week high.",
            "Pullback: closed -1.5% on 2026-12-24 at ₹4,220.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.3 ATR above its 20-day average (₹4,195.56), not stretched. Typical daily move 1.7%."
          ],
          "data": [
            [
              "Close (12/24)",
              "₹4,220.00"
            ],
            [
              "3-month vs index",
              "+0.8 pts"
            ],
            [
              "Yesterday",
              "-1.5%"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Larsen & Toubro Ltd. (LT.NS) quote",
              "https://finance.yahoo.com/quote/LT.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 4220.0,
            "date": "2026-12-24",
            "researchPrice": 4220.0,
            "researchDate": "2026-12-24",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹727 cr (min ₹100 cr), price ₹4,220.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹4195.56"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+28.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.74% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.74,
            "sma20": 4195.56,
            "sma50": 4037.77,
            "sma200": 3950.96,
            "rs1m": 3.63,
            "rs3m": 0.79,
            "fromHigh52": -4.95,
            "fromLow52": 28.34,
            "avgValue20": 7268178459,
            "extAtr": 0.33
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
        ]
      ]
    },
    {
      "id": "2026-12-25-daily",
      "horizon": "daily",
      "date": "2026-12-25",
      "horizonDays": 1,
      "expires": "2026-12-25",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7430.93,
          "closed": true,
          "summary": "Neutral: the S&P 500 closed at 7,430.93 on 2026-12-24 (+0.7%). The exchange is closed today for a holiday, so there is no list."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25280.4,
          "closed": true,
          "summary": "Risk-on: the Nifty 50 closed at 25,280.40 on 2026-12-24 (-1.0%). The exchange is closed today for a holiday, so there is no list."
        }
      },
      "picks": [],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ]
      ]
    },
    {
      "id": "2026-12-24-daily",
      "horizon": "daily",
      "date": "2026-12-24",
      "horizonDays": 1,
      "expires": "2026-12-24",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7378.44,
          "summary": "Risk-off: the S&P 500 closed at 7,378.44 on 2026-12-23 (+0.8%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25526.0,
          "summary": "Risk-on: the Nifty 50 closed at 25,526.00 on 2026-12-23 (+0.2%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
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
          "refPrice": 724.43,
          "refDate": "2026-12-23",
          "buyLow": 717.73,
          "buyHigh": 727.78,
          "target": 747.89,
          "stop": 706.0,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 45 pts more than the S&P 500 over 3 months, 1% off its 52-week high, -0.1% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +45.3 pts vs the S&P 500 over 3 months, rising 50-day average ($665.05), -1.3% from its 52-week high.",
            "Pullback: closed -0.1% on 2026-12-23 at $724.43; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.7 ATR above its 20-day average ($712.43), not stretched. Typical daily move 2.3%."
          ],
          "data": [
            [
              "Close (12/23)",
              "$724.43"
            ],
            [
              "3-month vs index",
              "+45.3 pts"
            ],
            [
              "Yesterday",
              "-0.1%"
            ],
            [
              "vs 20-day avg",
              "+0.7 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Idexx Laboratories (IDXX) quote",
              "https://finance.yahoo.com/quote/IDXX/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 724.43,
            "date": "2026-12-23",
            "researchPrice": 724.43,
            "researchDate": "2026-12-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $382M (min $50M), price $724.43"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $712.43"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+44.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.31% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.31,
            "sma20": 712.43,
            "sma50": 665.05,
            "sma200": 581.93,
            "rs1m": 3.5,
            "rs3m": 45.34,
            "fromHigh52": -1.32,
            "fromLow52": 44.71,
            "avgValue20": 382401115,
            "extAtr": 0.72
          }
        },
        {
          "market": "US",
          "symbol": "CBOE",
          "yahoo": "CBOE",
          "name": "Cboe Global Markets",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 373.1,
          "refDate": "2026-12-23",
          "buyLow": 368.95,
          "buyHigh": 375.17,
          "target": 387.61,
          "stop": 361.7,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 44 pts more than the S&P 500 over 3 months, 5% off its 52-week high, +0.3% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +43.7 pts vs the S&P 500 over 3 months, rising 50-day average ($353.41), -4.7% from its 52-week high.",
            "Not chasing: closed +0.3% on 2026-12-23 at $373.10, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.3 ATR above its 20-day average ($369.61), not stretched. Typical daily move 2.8%."
          ],
          "data": [
            [
              "Close (12/23)",
              "$373.10"
            ],
            [
              "3-month vs index",
              "+43.7 pts"
            ],
            [
              "Yesterday",
              "+0.3%"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Cboe Global Markets (CBOE) quote",
              "https://finance.yahoo.com/quote/CBOE/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 373.1,
            "date": "2026-12-23",
            "researchPrice": 373.1,
            "researchDate": "2026-12-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $341M (min $50M), price $373.1"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $369.61"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+64.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.78% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.78,
            "sma20": 369.61,
            "sma50": 353.41,
            "sma200": 308.08,
            "rs1m": 3.25,
            "rs3m": 43.67,
            "fromHigh52": -4.67,
            "fromLow52": 64.25,
            "avgValue20": 340558497,
            "extAtr": 0.34
          }
        },
        {
          "market": "US",
          "symbol": "MRSH",
          "yahoo": "MRSH",
          "name": "Marsh McLennan",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 211.73,
          "refDate": "2026-12-23",
          "buyLow": 210.03,
          "buyHigh": 212.58,
          "target": 217.67,
          "stop": 207.07,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 29 pts more than the S&P 500 over 3 months, 4% off its 52-week high, +1.3% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +28.8 pts vs the S&P 500 over 3 months, rising 50-day average ($204.88), -3.7% from its 52-week high.",
            "Not chasing: closed +1.3% on 2026-12-23 at $211.73, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.1 ATR above its 20-day average ($211.50), not stretched. Typical daily move 2.0%."
          ],
          "data": [
            [
              "Close (12/23)",
              "$211.73"
            ],
            [
              "3-month vs index",
              "+28.8 pts"
            ],
            [
              "Yesterday",
              "+1.3%"
            ],
            [
              "vs 20-day avg",
              "+0.1 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Marsh McLennan (MRSH) quote",
              "https://finance.yahoo.com/quote/MRSH/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 211.73,
            "date": "2026-12-23",
            "researchPrice": 211.73,
            "researchDate": "2026-12-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $514M (min $50M), price $211.73"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $211.5"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+35.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.0% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.0,
            "sma20": 211.5,
            "sma50": 204.88,
            "sma200": 182.36,
            "rs1m": 0.29,
            "rs3m": 28.83,
            "fromHigh52": -3.72,
            "fromLow52": 35.2,
            "avgValue20": 513926534,
            "extAtr": 0.05
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12887.0,
          "refDate": "2026-12-23",
          "buyLow": 12766.75,
          "buyHigh": 12947.1,
          "target": 13307.8,
          "stop": 12556.35,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 28 pts more than the Nifty 50 over 3 months, 1% off its 52-week high, -0.3% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +27.9 pts vs the Nifty 50 over 3 months, rising 50-day average (₹11,122.29), -1.2% from its 52-week high.",
            "Pullback: closed -0.3% on 2026-12-23 at ₹12,887.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 1.1 ATR above its 20-day average (₹12,566.73), stretched (the score penalises this). Typical daily move 2.3%."
          ],
          "data": [
            [
              "Close (12/23)",
              "₹12,887.00"
            ],
            [
              "3-month vs index",
              "+27.9 pts"
            ],
            [
              "Yesterday",
              "-0.3%"
            ],
            [
              "vs 20-day avg",
              "+1.1 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories Ltd. (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 12887.0,
            "date": "2026-12-23",
            "researchPrice": 12887.0,
            "researchDate": "2026-12-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹685 cr (min ₹100 cr), price ₹12,887.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12566.73"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+128.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.33% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.33,
            "sma20": 12566.73,
            "sma50": 11122.29,
            "sma200": 8323.66,
            "rs1m": 14.33,
            "rs3m": 27.92,
            "fromHigh52": -1.17,
            "fromLow52": 128.19,
            "avgValue20": 6849878783,
            "extAtr": 1.07
          }
        },
        {
          "market": "IN",
          "symbol": "AUROPHARMA",
          "yahoo": "AUROPHARMA.NS",
          "name": "Aurobindo Pharma Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 1938.0,
          "refDate": "2026-12-23",
          "buyLow": 1920.55,
          "buyHigh": 1946.75,
          "target": 1999.1,
          "stop": 1890.0,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 4 pts more than the Nifty 50 over 3 months, 2% off its 52-week high, -1.2% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +4.1 pts vs the Nifty 50 over 3 months, rising 50-day average (₹1,787.49), -2.0% from its 52-week high.",
            "Pullback: closed -1.2% on 2026-12-23 at ₹1,938.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 1.1 ATR above its 20-day average (₹1,888.95), stretched (the score penalises this). Typical daily move 2.2%."
          ],
          "data": [
            [
              "Close (12/23)",
              "₹1,938.00"
            ],
            [
              "3-month vs index",
              "+4.1 pts"
            ],
            [
              "Yesterday",
              "-1.2%"
            ],
            [
              "vs 20-day avg",
              "+1.1 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Aurobindo Pharma Ltd. (AUROPHARMA.NS) quote",
              "https://finance.yahoo.com/quote/AUROPHARMA.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1938.0,
            "date": "2026-12-23",
            "researchPrice": 1938.0,
            "researchDate": "2026-12-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹225 cr (min ₹100 cr), price ₹1,938.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1888.95"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+75.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.25% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.25,
            "sma20": 1888.95,
            "sma50": 1787.49,
            "sma200": 1578.3,
            "rs1m": 7.18,
            "rs3m": 4.09,
            "fromHigh52": -2.02,
            "fromLow52": 75.23,
            "avgValue20": 2254281271,
            "extAtr": 1.12
          }
        },
        {
          "market": "IN",
          "symbol": "EICHERMOT",
          "yahoo": "EICHERMOT.NS",
          "name": "Eicher Motors Ltd.",
          "sector": "Automobile and Auto Components",
          "currency": "INR",
          "refPrice": 8404.0,
          "refDate": "2026-12-23",
          "buyLow": 8337.15,
          "buyHigh": 8437.45,
          "target": 8638.0,
          "stop": 8220.15,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 3 pts more than the Nifty 50 over 3 months, 1% off its 52-week high, +0.5% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +2.9 pts vs the Nifty 50 over 3 months, rising 50-day average (₹7,783.94), -1.5% from its 52-week high.",
            "Not chasing: closed +0.5% on 2026-12-23 at ₹8,404.00, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.9 ATR above its 20-day average (₹8,247.40), not stretched. Typical daily move 2.0%."
          ],
          "data": [
            [
              "Close (12/23)",
              "₹8,404.00"
            ],
            [
              "3-month vs index",
              "+2.9 pts"
            ],
            [
              "Yesterday",
              "+0.5%"
            ],
            [
              "vs 20-day avg",
              "+0.9 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Eicher Motors Ltd. (EICHERMOT.NS) quote",
              "https://finance.yahoo.com/quote/EICHERMOT.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 8404.0,
            "date": "2026-12-23",
            "researchPrice": 8404.0,
            "researchDate": "2026-12-23",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹372 cr (min ₹100 cr), price ₹8,404.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹8247.4"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+30.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.9 ATR from 20-day avg (max +3.0)"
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
            "sma20": 8247.4,
            "sma50": 7783.94,
            "sma200": 7485.81,
            "rs1m": 2.13,
            "rs3m": 2.85,
            "fromHigh52": -1.48,
            "fromLow52": 30.46,
            "avgValue20": 3720223647,
            "extAtr": 0.94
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
        ]
      ]
    },
    {
      "id": "2026-12-22-daily",
      "horizon": "daily",
      "date": "2026-12-22",
      "horizonDays": 1,
      "expires": "2026-12-22",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7349.16,
          "summary": "Risk-off: the S&P 500 closed at 7,349.16 on 2026-12-21 (+0.7%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site.",
          "chartSkipped": {
            "IDXX": "would be a third pick from Health Care (2-per-sector cap)"
          }
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25562.55,
          "summary": "Risk-on: the Nifty 50 closed at 25,562.55 on 2026-12-21 (-0.7%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "DGX",
          "yahoo": "DGX",
          "name": "Quest Diagnostics",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 268.34,
          "refDate": "2026-12-21",
          "buyLow": 266.15,
          "buyHigh": 269.44,
          "target": 276.01,
          "stop": 262.31,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 20 pts more than the S&P 500 over 3 months, 2% off its 52-week high, -1.3% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +19.6 pts vs the S&P 500 over 3 months, rising 50-day average ($255.90), -2.4% from its 52-week high.",
            "Pullback: closed -1.3% on 2026-12-21 at $268.34; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.3 ATR above its 20-day average ($266.84), not stretched. Typical daily move 2.0%."
          ],
          "data": [
            [
              "Close (12/21)",
              "$268.34"
            ],
            [
              "3-month vs index",
              "+19.6 pts"
            ],
            [
              "Yesterday",
              "-1.3%"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Quest Diagnostics (DGX) quote",
              "https://finance.yahoo.com/quote/DGX/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 268.34,
            "date": "2026-12-21",
            "researchPrice": 268.34,
            "researchDate": "2026-12-21",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $270M (min $50M), price $268.34"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $266.84"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +1.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+56.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.04% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.04,
            "sma20": 266.84,
            "sma50": 255.9,
            "sma200": 223.66,
            "rs1m": 1.15,
            "rs3m": 19.65,
            "fromHigh52": -2.38,
            "fromLow52": 56.76,
            "avgValue20": 269924567,
            "extAtr": 0.27
          }
        },
        {
          "market": "US",
          "symbol": "LH",
          "yahoo": "LH",
          "name": "Labcorp",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 380.49,
          "refDate": "2026-12-21",
          "buyLow": 377.56,
          "buyHigh": 381.95,
          "target": 390.74,
          "stop": 372.43,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 27 pts more than the S&P 500 over 3 months, 2% off its 52-week high, +0.0% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +27.5 pts vs the S&P 500 over 3 months, rising 50-day average ($360.59), -2.1% from its 52-week high.",
            "Not chasing: closed +0.0% on 2026-12-21 at $380.49, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.4 ATR above its 20-day average ($377.61), not stretched. Typical daily move 1.9%."
          ],
          "data": [
            [
              "Close (12/21)",
              "$380.49"
            ],
            [
              "3-month vs index",
              "+27.5 pts"
            ],
            [
              "Yesterday",
              "+0.0%"
            ],
            [
              "vs 20-day avg",
              "+0.4 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Labcorp (LH) quote",
              "https://finance.yahoo.com/quote/LH/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 380.49,
            "date": "2026-12-21",
            "researchPrice": 380.49,
            "researchDate": "2026-12-21",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $249M (min $50M), price $380.49"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $377.61"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+55.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.92% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.92,
            "sma20": 377.61,
            "sma50": 360.59,
            "sma200": 304.39,
            "rs1m": 0.73,
            "rs3m": 27.48,
            "fromHigh52": -2.14,
            "fromLow52": 55.3,
            "avgValue20": 248695340,
            "extAtr": 0.39
          }
        },
        {
          "market": "US",
          "symbol": "CPAY",
          "yahoo": "CPAY",
          "name": "Corpay",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 458.63,
          "refDate": "2026-12-21",
          "buyLow": 453.0,
          "buyHigh": 461.44,
          "target": 478.32,
          "stop": 443.16,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 22 pts more than the S&P 500 over 3 months, 4% off its 52-week high, -2.7% yesterday (ranked #4 by the pullback score).",
          "reasons": [
            "Leader: +22.1 pts vs the S&P 500 over 3 months, rising 50-day average ($435.46), -4.4% from its 52-week high.",
            "Pullback: closed -2.7% on 2026-12-21 at $458.63; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.3 ATR above its 20-day average ($453.80), not stretched. Typical daily move 3.1%."
          ],
          "data": [
            [
              "Close (12/21)",
              "$458.63"
            ],
            [
              "3-month vs index",
              "+22.1 pts"
            ],
            [
              "Yesterday",
              "-2.7%"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Corpay (CPAY) quote",
              "https://finance.yahoo.com/quote/CPAY/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 458.63,
            "date": "2026-12-21",
            "researchPrice": 458.63,
            "researchDate": "2026-12-21",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $301M (min $50M), price $458.63"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $453.8"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+63.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.07% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.07,
            "sma20": 453.8,
            "sma50": 435.46,
            "sma200": 376.63,
            "rs1m": 3.18,
            "rs3m": 22.06,
            "fromHigh52": -4.36,
            "fromLow52": 63.12,
            "avgValue20": 301388655,
            "extAtr": 0.34
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12600.0,
          "refDate": "2026-12-21",
          "buyLow": 12480.45,
          "buyHigh": 12659.8,
          "target": 13018.5,
          "stop": 12271.2,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 25 pts more than the Nifty 50 over 3 months, 3% off its 52-week high, -0.4% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +25.3 pts vs the Nifty 50 over 3 months, rising 50-day average (₹10,980.09), -3.4% from its 52-week high.",
            "Pullback: closed -0.4% on 2026-12-21 at ₹12,600.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.6 ATR above its 20-day average (₹12,422.15), not stretched. Typical daily move 2.4%."
          ],
          "data": [
            [
              "Close (12/21)",
              "₹12,600.00"
            ],
            [
              "3-month vs index",
              "+25.3 pts"
            ],
            [
              "Yesterday",
              "-0.4%"
            ],
            [
              "vs 20-day avg",
              "+0.6 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories Ltd. (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 12600.0,
            "date": "2026-12-21",
            "researchPrice": 12600.0,
            "researchDate": "2026-12-21",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹729 cr (min ₹100 cr), price ₹12,600.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12422.15"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +12.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+123.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.37% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.37,
            "sma20": 12422.15,
            "sma50": 10980.09,
            "sma200": 8259.02,
            "rs1m": 12.53,
            "rs3m": 25.3,
            "fromHigh52": -3.37,
            "fromLow52": 123.11,
            "avgValue20": 7287526114,
            "extAtr": 0.59
          }
        },
        {
          "market": "IN",
          "symbol": "BOSCHLTD",
          "yahoo": "BOSCHLTD.NS",
          "name": "Bosch Ltd.",
          "sector": "Automobile and Auto Components",
          "currency": "INR",
          "refPrice": 56600.0,
          "refDate": "2026-12-21",
          "buyLow": 56031.5,
          "buyHigh": 56884.25,
          "target": 58589.7,
          "stop": 55036.65,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 9 pts more than the Nifty 50 over 3 months, 5% off its 52-week high, -4.2% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +8.7 pts vs the Nifty 50 over 3 months, rising 50-day average (₹50,300.00), -4.6% from its 52-week high.",
            "Pullback: closed -4.2% on 2026-12-21 at ₹56,600.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 1.3 ATR above its 20-day average (₹54,744.75), stretched (the score penalises this). Typical daily move 2.5%."
          ],
          "data": [
            [
              "Close (12/21)",
              "₹56,600.00"
            ],
            [
              "3-month vs index",
              "+8.7 pts"
            ],
            [
              "Yesterday",
              "-4.2%"
            ],
            [
              "vs 20-day avg",
              "+1.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Bosch Ltd. (BOSCHLTD.NS) quote",
              "https://finance.yahoo.com/quote/BOSCHLTD.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 56600.0,
            "date": "2026-12-21",
            "researchPrice": 56600.0,
            "researchDate": "2026-12-21",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹329 cr (min ₹100 cr), price ₹56,600.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹54744.75"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+97.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.51% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.51,
            "sma20": 54744.75,
            "sma50": 50300.0,
            "sma200": 42615.2,
            "rs1m": 14.38,
            "rs3m": 8.72,
            "fromHigh52": -4.63,
            "fromLow52": 97.83,
            "avgValue20": 3291043120,
            "extAtr": 1.31
          }
        },
        {
          "market": "IN",
          "symbol": "KOTAKBANK",
          "yahoo": "KOTAKBANK.NS",
          "name": "Kotak Mahindra Bank Ltd.",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 522.0,
          "refDate": "2026-12-21",
          "buyLow": 517.65,
          "buyHigh": 524.2,
          "target": 537.3,
          "stop": 509.95,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 15 pts more than the Nifty 50 over 3 months, 3% off its 52-week high, +0.2% yesterday (ranked #3 by the pullback score).",
          "reasons": [
            "Leader: +15.5 pts vs the Nifty 50 over 3 months, rising 50-day average (₹483.83), -2.8% from its 52-week high.",
            "Not chasing: closed +0.2% on 2026-12-21 at ₹522.00, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.5 ATR above its 20-day average (₹516.37), not stretched. Typical daily move 2.1%."
          ],
          "data": [
            [
              "Close (12/21)",
              "₹522.00"
            ],
            [
              "3-month vs index",
              "+15.5 pts"
            ],
            [
              "Yesterday",
              "+0.2%"
            ],
            [
              "vs 20-day avg",
              "+0.5 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Kotak Mahindra Bank Ltd. (KOTAKBANK.NS) quote",
              "https://finance.yahoo.com/quote/KOTAKBANK.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 522.0,
            "date": "2026-12-21",
            "researchPrice": 522.0,
            "researchDate": "2026-12-21",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹763 cr (min ₹100 cr), price ₹522.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹516.37"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+51.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.09% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.49 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.09,
            "sma20": 516.37,
            "sma50": 483.83,
            "sma200": 414.52,
            "rs1m": 3.59,
            "rs3m": 15.48,
            "fromHigh52": -2.8,
            "fromLow52": 51.09,
            "avgValue20": 7632096201,
            "extAtr": 0.51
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
        ]
      ]
    },
    {
      "id": "2026-12-21-daily",
      "horizon": "daily",
      "date": "2026-12-21",
      "horizonDays": 1,
      "expires": "2026-12-21",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7301.33,
          "summary": "Risk-off: the S&P 500 closed at 7,301.33 on 2026-12-18 (+1.5%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site.",
          "chartSkipped": {
            "LH": "would be a third pick from Health Care (2-per-sector cap)"
          }
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25728.55,
          "summary": "Risk-on: the Nifty 50 closed at 25,728.55 on 2026-12-18 (+0.3%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the pullback ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
          "chartSkipped": {
            "M&M.NS": "would be a third pick from Other (2-per-sector cap)",
            "MANKIND.NS": "would be a third pick from Other (2-per-sector cap)",
            "EICHERMOT.NS": "would be a third pick from Other (2-per-sector cap)",
            "AUROPHARMA.NS": "would be a third pick from Other (2-per-sector cap)",
            "LT.NS": "would be a third pick from Other (2-per-sector cap)",
            "TATACONSUM.NS": "would be a third pick from Other (2-per-sector cap)",
            "MOTILALOFS.NS": "would be a third pick from Other (2-per-sector cap)",
            "TECHM.NS": "would be a third pick from Other (2-per-sector cap)",
            "HAL.NS": "would be a third pick from Other (2-per-sector cap)",
            "MAXHEALTH.NS": "would be a third pick from Other (2-per-sector cap)",
            "BANKINDIA.NS": "would be a third pick from Other (2-per-sector cap)",
            "BANKBARODA.NS": "would be a third pick from Other (2-per-sector cap)",
            "MARICO.NS": "would be a third pick from Other (2-per-sector cap)",
            "COFORGE.NS": "would be a third pick from Other (2-per-sector cap)"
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
          "refPrice": 710.73,
          "refDate": "2026-12-18",
          "buyLow": 703.32,
          "buyHigh": 714.44,
          "target": 736.67,
          "stop": 690.35,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 44 pts more than the S&P 500 over 3 months, 3% off its 52-week high, +0.5% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +43.9 pts vs the S&P 500 over 3 months, rising 50-day average ($652.92), -3.2% from its 52-week high.",
            "Not chasing: closed +0.5% on 2026-12-18 at $710.73, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.2 ATR above its 20-day average ($707.76), not stretched. Typical daily move 2.6%."
          ],
          "data": [
            [
              "Close (12/18)",
              "$710.73"
            ],
            [
              "3-month vs index",
              "+43.9 pts"
            ],
            [
              "Yesterday",
              "+0.5%"
            ],
            [
              "vs 20-day avg",
              "+0.2 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Idexx Laboratories (IDXX) quote",
              "https://finance.yahoo.com/quote/IDXX/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 710.73,
            "date": "2026-12-18",
            "researchPrice": 710.73,
            "researchDate": "2026-12-18",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $401M (min $50M), price $710.73"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $707.76"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+42.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.61% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.61,
            "sma20": 707.76,
            "sma50": 652.92,
            "sma200": 580.17,
            "rs1m": 2.06,
            "rs3m": 43.9,
            "fromHigh52": -3.19,
            "fromLow52": 41.97,
            "avgValue20": 400927755,
            "extAtr": 0.16
          }
        },
        {
          "market": "US",
          "symbol": "EW",
          "yahoo": "EW",
          "name": "Edwards Lifesciences",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 105.9,
          "refDate": "2026-12-18",
          "buyLow": 104.95,
          "buyHigh": 106.37,
          "target": 109.22,
          "stop": 103.29,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 26 pts more than the S&P 500 over 3 months, 3% off its 52-week high, -0.4% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +25.9 pts vs the S&P 500 over 3 months, rising 50-day average ($99.47), -2.8% from its 52-week high.",
            "Pullback: closed -0.4% on 2026-12-18 at $105.90; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.1 ATR above its 20-day average ($105.66), not stretched. Typical daily move 2.2%."
          ],
          "data": [
            [
              "Close (12/18)",
              "$105.90"
            ],
            [
              "3-month vs index",
              "+25.9 pts"
            ],
            [
              "Yesterday",
              "-0.4%"
            ],
            [
              "vs 20-day avg",
              "+0.1 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Edwards Lifesciences (EW) quote",
              "https://finance.yahoo.com/quote/EW/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 105.9,
            "date": "2026-12-18",
            "researchPrice": 105.9,
            "researchDate": "2026-12-18",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $419M (min $50M), price $105.9"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $105.66"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+41.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.24% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.24,
            "sma20": 105.66,
            "sma50": 99.47,
            "sma200": 89.28,
            "rs1m": 0.94,
            "rs3m": 25.85,
            "fromHigh52": -2.79,
            "fromLow52": 41.84,
            "avgValue20": 418590841,
            "extAtr": 0.1
          }
        },
        {
          "market": "US",
          "symbol": "VMRK",
          "yahoo": "VMRK",
          "name": "Vivmark Residential",
          "sector": "Real Estate",
          "currency": "USD",
          "refPrice": 65.72,
          "refDate": "2026-12-18",
          "buyLow": 65.24,
          "buyHigh": 65.96,
          "target": 67.39,
          "stop": 64.41,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 13 pts more than the S&P 500 over 3 months, 8% off its 52-week high, -0.8% yesterday (ranked #4 by the pullback score).",
          "reasons": [
            "Leader: +13.1 pts vs the S&P 500 over 3 months, rising 50-day average ($63.89), -8.1% from its 52-week high.",
            "Pullback: closed -0.8% on 2026-12-18 at $65.72; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 0.3 ATR above its 20-day average ($65.40), not stretched. Typical daily move 1.8%."
          ],
          "data": [
            [
              "Close (12/18)",
              "$65.72"
            ],
            [
              "3-month vs index",
              "+13.1 pts"
            ],
            [
              "Yesterday",
              "-0.8%"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Vivmark Residential (VMRK) quote",
              "https://finance.yahoo.com/quote/VMRK/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 65.72,
            "date": "2026-12-18",
            "researchPrice": 65.72,
            "researchDate": "2026-12-18",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $373M (min $50M), price $65.72"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $65.4"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+14.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 1.81% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 1.81,
            "sma20": 65.4,
            "sma50": 63.89,
            "sma200": 64.37,
            "rs1m": 3.76,
            "rs3m": 13.08,
            "fromHigh52": -8.08,
            "fromLow52": 14.16,
            "avgValue20": 373231575,
            "extAtr": 0.27
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "DIVISLAB.NS",
          "sector": "Other",
          "currency": "INR",
          "refPrice": 12655.0,
          "refDate": "2026-12-18",
          "buyLow": 12533.45,
          "buyHigh": 12715.75,
          "target": 13080.35,
          "stop": 12320.8,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a leader on a pullback, up 27 pts more than the Nifty 50 over 3 months, 3% off its 52-week high, -0.6% yesterday (ranked #1 by the pullback score).",
          "reasons": [
            "Leader: +27.4 pts vs the Nifty 50 over 3 months, rising 50-day average (₹10,919.85), -3.0% from its 52-week high.",
            "Pullback: closed -0.6% on 2026-12-18 at ₹12,655.00; after a down day, leaders have tended to bounce the next session (short-term reversal).",
            "Position: 1.0 ATR above its 20-day average (₹12,351.17), not stretched. Typical daily move 2.4%."
          ],
          "data": [
            [
              "Close (12/18)",
              "₹12,655.00"
            ],
            [
              "3-month vs index",
              "+27.4 pts"
            ],
            [
              "Yesterday",
              "-0.6%"
            ],
            [
              "vs 20-day avg",
              "+1.0 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – DIVISLAB.NS (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 12655.0,
            "date": "2026-12-18",
            "researchPrice": 12655.0,
            "researchDate": "2026-12-18",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹736 cr (min ₹100 cr), price ₹12,655.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12351.17"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +12.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+124.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.4% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.4,
            "sma20": 12351.17,
            "sma50": 10919.85,
            "sma200": 8228.0,
            "rs1m": 12.56,
            "rs3m": 27.38,
            "fromHigh52": -2.95,
            "fromLow52": 124.08,
            "avgValue20": 7361246150,
            "extAtr": 1.0
          }
        },
        {
          "market": "IN",
          "symbol": "KOTAKBANK",
          "yahoo": "KOTAKBANK.NS",
          "name": "KOTAKBANK.NS",
          "sector": "Other",
          "currency": "INR",
          "refPrice": 520.85,
          "refDate": "2026-12-18",
          "buyLow": 516.35,
          "buyHigh": 523.1,
          "target": 536.55,
          "stop": 508.55,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: a calm leader, up 15 pts more than the Nifty 50 over 3 months, 3% off its 52-week high, +0.4% yesterday (ranked #2 by the pullback score).",
          "reasons": [
            "Leader: +14.7 pts vs the Nifty 50 over 3 months, rising 50-day average (₹482.19), -3.0% from its 52-week high.",
            "Not chasing: closed +0.4% on 2026-12-18 at ₹520.85, a quiet day; the score prefers leaders that didn't just spike.",
            "Position: 0.4 ATR above its 20-day average (₹516.06), not stretched. Typical daily move 2.1%."
          ],
          "data": [
            [
              "Close (12/18)",
              "₹520.85"
            ],
            [
              "3-month vs index",
              "+14.7 pts"
            ],
            [
              "Yesterday",
              "+0.4%"
            ],
            [
              "vs 20-day avg",
              "+0.4 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – KOTAKBANK.NS (KOTAKBANK.NS) quote",
              "https://finance.yahoo.com/quote/KOTAKBANK.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 520.85,
            "date": "2026-12-18",
            "researchPrice": 520.85,
            "researchDate": "2026-12-18",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹775 cr (min ₹100 cr), price ₹520.85"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹516.06"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+50.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.15% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.51 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.15,
            "sma20": 516.06,
            "sma50": 482.19,
            "sma200": 414.03,
            "rs1m": 3.27,
            "rs3m": 14.7,
            "fromHigh52": -3.02,
            "fromLow52": 50.75,
            "avgValue20": 7753236408,
            "extAtr": 0.43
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
        ]
      ]
    },
    {
      "id": "2026-12-18-daily",
      "horizon": "daily",
      "date": "2026-12-18",
      "horizonDays": 1,
      "expires": "2026-12-18",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7196.6,
          "summary": "Risk-off: the S&P 500 closed at 7,196.60 on 2026-12-17 (+3.2%), below its 50-day (7,448) and 200-day (7,377) averages. This is a Chart-only list (CRITERIA §10): no screen stock had a fresh catalyst we could confirm, so these are the top 3 of the new pullback ranking (SI Score ≥ 40) with no judgment applied. They are the lowest-conviction picks on the site. None of the three reports earnings today.",
          "chartSkipped": {}
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25660.25,
          "summary": "Risk-on: the Nifty 50 closed at 25,660.25 on 2026-12-17 (-0.0%), above its rising 50-day (24,445) and 200-day (24,011) averages. This is a Chart-only list (CRITERIA §10): no stock had a fresh catalyst we could confirm, so these are the top 3 of the new pullback ranking (SI Score ≥ 40) with no judgment applied. They are the lowest-conviction picks on the site. Kotak and Axis are both banks (the 2-per-sector limit). None reports results today; today's NSE F&O ban list could not be fetched, though these are large-cap F&O names with very wide position limits.",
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
          "refPrice": 196.69,
          "refDate": "2026-12-17",
          "buyLow": 196.33,
          "buyHigh": 196.87,
          "target": 199.55,
          "stop": 194.63,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 51 pts more than the S&P 500 over 3 months with a rising 50-day average, 0.2% below its 52-week high (ranked #1 by the pullback score; SI Score 97).",
          "reasons": [
            "Trend: closed at $196.69 on 2026-12-17 (+0.1% that day), above a rising 50-day average ($195.35) and 0.2% below its 52-week high.",
            "Relative strength: +50.7 pts vs the S&P 500 over 3 months and +2.5 pts over 1 month.",
            "Position: 0.4 ATR above its 20-day average ($196.33); typical daily move (ATR) 0.5% of price."
          ],
          "data": [
            [
              "Close (12/17)",
              "$196.69"
            ],
            [
              "3-month vs index",
              "+50.7 pts"
            ],
            [
              "From 52-week high",
              "-0.2%"
            ],
            [
              "SI Score",
              "97"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – PTC Inc. (PTC) quote",
              "https://finance.yahoo.com/quote/PTC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 196.69,
            "date": "2026-12-17",
            "researchPrice": 196.69,
            "researchDate": "2026-12-17",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $272M (min $50M), price $196.69"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $196.33"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +2.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+81.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 0.46% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 0.46,
            "sma20": 196.33,
            "sma50": 195.35,
            "sma200": 153.37,
            "rs1m": 2.5,
            "rs3m": 50.67,
            "fromHigh52": -0.23,
            "fromLow52": 81.28,
            "avgValue20": 272460701,
            "extAtr": 0.4
          }
        },
        {
          "market": "US",
          "symbol": "LYV",
          "yahoo": "LYV",
          "name": "Live Nation Entertainment",
          "sector": "Communication Services",
          "currency": "USD",
          "refPrice": 188.12,
          "refDate": "2026-12-17",
          "buyLow": 186.34,
          "buyHigh": 189.01,
          "target": 194.36,
          "stop": 183.22,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 18 pts more than the S&P 500 over 3 months with a rising 50-day average, 4.8% below its 52-week high (ranked #2 by the pullback score; SI Score 57).",
          "reasons": [
            "Trend: closed at $188.12 on 2026-12-17 (-2.3% that day), above a rising 50-day average ($180.43) and 4.8% below its 52-week high.",
            "Relative strength: +18.5 pts vs the S&P 500 over 3 months and +8.7 pts over 1 month.",
            "Position: 0.0 ATR above its 20-day average ($188.06); typical daily move (ATR) 2.4% of price."
          ],
          "data": [
            [
              "Close (12/17)",
              "$188.12"
            ],
            [
              "3-month vs index",
              "+18.5 pts"
            ],
            [
              "From 52-week high",
              "-4.8%"
            ],
            [
              "SI Score",
              "57"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Live Nation Entertainment (LYV) quote",
              "https://finance.yahoo.com/quote/LYV/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 188.12,
            "date": "2026-12-17",
            "researchPrice": 188.12,
            "researchDate": "2026-12-17",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $547M (min $50M), price $188.12"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $188.06"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+39.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.37% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.37,
            "sma20": 188.06,
            "sma50": 180.43,
            "sma200": 172.25,
            "rs1m": 8.66,
            "rs3m": 18.5,
            "fromHigh52": -4.78,
            "fromLow52": 39.3,
            "avgValue20": 547498814,
            "extAtr": 0.01
          }
        },
        {
          "market": "US",
          "symbol": "IDXX",
          "yahoo": "IDXX",
          "name": "Idexx Laboratories",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 706.9,
          "refDate": "2026-12-17",
          "buyLow": 699.49,
          "buyHigh": 710.6,
          "target": 732.82,
          "stop": 686.53,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 44 pts more than the S&P 500 over 3 months with a rising 50-day average, 3.7% below its 52-week high (ranked #3 by the pullback score; SI Score 92).",
          "reasons": [
            "Trend: closed at $706.90 on 2026-12-17 (+1.1% that day), above a rising 50-day average ($648.97) and 3.7% below its 52-week high.",
            "Relative strength: +44.1 pts vs the S&P 500 over 3 months and +4.4 pts over 1 month.",
            "Position: 0.0 ATR above its 20-day average ($706.71); typical daily move (ATR) 2.6% of price."
          ],
          "data": [
            [
              "Close (12/17)",
              "$706.90"
            ],
            [
              "3-month vs index",
              "+44.1 pts"
            ],
            [
              "From 52-week high",
              "-3.7%"
            ],
            [
              "SI Score",
              "92"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Idexx Laboratories (IDXX) quote",
              "https://finance.yahoo.com/quote/IDXX/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 706.9,
            "date": "2026-12-17",
            "researchPrice": 706.9,
            "researchDate": "2026-12-17",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $356M (min $50M), price $706.9"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $706.71"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+41.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.62% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.62,
            "sma20": 706.71,
            "sma50": 648.97,
            "sma200": 579.71,
            "rs1m": 4.37,
            "rs3m": 44.09,
            "fromHigh52": -3.71,
            "fromLow52": 41.21,
            "avgValue20": 356032503,
            "extAtr": 0.01
          }
        },
        {
          "market": "IN",
          "symbol": "INDIGO",
          "yahoo": "INDIGO.NS",
          "name": "InterGlobe Aviation Ltd.",
          "sector": "Services",
          "currency": "INR",
          "refPrice": 5710.0,
          "refDate": "2026-12-17",
          "buyLow": 5658.05,
          "buyHigh": 5735.95,
          "target": 5891.8,
          "stop": 5567.15,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 9 pts more than the Nifty 50 over 3 months with a rising 50-day average, 1.9% below its 52-week high (ranked #1 by the pullback score; SI Score 57).",
          "reasons": [
            "Trend: closed at ₹5,710.00 on 2026-12-17 (-1.6% that day), above a rising 50-day average (₹5,264.63) and 1.9% below its 52-week high.",
            "Relative strength: +8.6 pts vs the Nifty 50 over 3 months and +0.7 pts over 1 month.",
            "Position: 0.5 ATR above its 20-day average (₹5,642.49); typical daily move (ATR) 2.3% of price."
          ],
          "data": [
            [
              "Close (12/17)",
              "₹5,710.00"
            ],
            [
              "3-month vs index",
              "+8.6 pts"
            ],
            [
              "From 52-week high",
              "-1.9%"
            ],
            [
              "SI Score",
              "57"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – InterGlobe Aviation Ltd. (INDIGO.NS) quote",
              "https://finance.yahoo.com/quote/INDIGO.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 5710.0,
            "date": "2026-12-17",
            "researchPrice": 5710.0,
            "researchDate": "2026-12-17",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹447 cr (min ₹100 cr), price ₹5,710.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹5642.49"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+46.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.27% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.27,
            "sma20": 5642.49,
            "sma50": 5264.63,
            "sma200": 4910.05,
            "rs1m": 0.69,
            "rs3m": 8.57,
            "fromHigh52": -1.92,
            "fromLow52": 46.59,
            "avgValue20": 4473128932,
            "extAtr": 0.52
          }
        },
        {
          "market": "IN",
          "symbol": "KOTAKBANK",
          "yahoo": "KOTAKBANK.NS",
          "name": "Kotak Mahindra Bank Ltd.",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 518.9,
          "refDate": "2026-12-17",
          "buyLow": 514.4,
          "buyHigh": 521.15,
          "target": 534.65,
          "stop": 506.5,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 16 pts more than the Nifty 50 over 3 months with a rising 50-day average, 3.4% below its 52-week high (ranked #2 by the pullback score; SI Score 63).",
          "reasons": [
            "Trend: closed at ₹518.90 on 2026-12-17 (+0.4% that day), above a rising 50-day average (₹480.41) and 3.4% below its 52-week high.",
            "Relative strength: +15.6 pts vs the Nifty 50 over 3 months and +3.3 pts over 1 month.",
            "Position: 0.3 ATR above its 20-day average (₹515.17); typical daily move (ATR) 2.2% of price."
          ],
          "data": [
            [
              "Close (12/17)",
              "₹518.90"
            ],
            [
              "3-month vs index",
              "+15.6 pts"
            ],
            [
              "From 52-week high",
              "-3.4%"
            ],
            [
              "SI Score",
              "63"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Kotak Mahindra Bank Ltd. (KOTAKBANK.NS) quote",
              "https://finance.yahoo.com/quote/KOTAKBANK.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 518.9,
            "date": "2026-12-17",
            "researchPrice": 518.9,
            "researchDate": "2026-12-17",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹773 cr (min ₹100 cr), price ₹518.9"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹515.17"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+50.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.17% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.17,
            "sma20": 515.17,
            "sma50": 480.41,
            "sma200": 413.57,
            "rs1m": 3.28,
            "rs3m": 15.63,
            "fromHigh52": -3.38,
            "fromLow52": 50.19,
            "avgValue20": 7726666361,
            "extAtr": 0.33
          }
        },
        {
          "market": "IN",
          "symbol": "AXISBANK",
          "yahoo": "AXISBANK.NS",
          "name": "Axis Bank Ltd.",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 1429.7,
          "refDate": "2026-12-17",
          "buyLow": 1417.05,
          "buyHigh": 1436.05,
          "target": 1474.0,
          "stop": 1394.9,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 6 pts more than the Nifty 50 over 3 months with a rising 50-day average, 3.5% below its 52-week high (ranked #3 by the pullback score; SI Score 70).",
          "reasons": [
            "Trend: closed at ₹1,429.70 on 2026-12-17 (-0.7% that day), above a rising 50-day average (₹1,329.18) and 3.5% below its 52-week high.",
            "Relative strength: +5.9 pts vs the Nifty 50 over 3 months and +3.4 pts over 1 month.",
            "Position: 0.2 ATR above its 20-day average (₹1,423.40); typical daily move (ATR) 2.2% of price."
          ],
          "data": [
            [
              "Close (12/17)",
              "₹1,429.70"
            ],
            [
              "3-month vs index",
              "+5.9 pts"
            ],
            [
              "From 52-week high",
              "-3.5%"
            ],
            [
              "SI Score",
              "70"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Axis Bank Ltd. (AXISBANK.NS) quote",
              "https://finance.yahoo.com/quote/AXISBANK.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 1429.7,
            "date": "2026-12-17",
            "researchPrice": 1429.7,
            "researchDate": "2026-12-17",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹1,091 cr (min ₹100 cr), price ₹1,429.7"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹1423.4"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +3.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+24.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.21% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.21,
            "sma20": 1423.4,
            "sma50": 1329.18,
            "sma200": 1291.84,
            "rs1m": 3.36,
            "rs3m": 5.92,
            "fromHigh52": -3.46,
            "fromLow52": 24.29,
            "avgValue20": 10908021383,
            "extAtr": 0.2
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
        ]
      ]
    },
    {
      "id": "2026-12-17-daily",
      "horizon": "daily",
      "date": "2026-12-17",
      "horizonDays": 1,
      "expires": "2026-12-17",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 6974.08,
          "summary": "Risk-off: the S&P 500 closed at 6,974.08 on 2026-12-16 (+1.2%), below its 50-day (7,460) and 200-day (7,375) averages. This is a Chart-only list (CRITERIA §10): no screen stock had a fresh catalyst we could confirm, and Plan B is retired from today, so these are the top 3 of the new pullback ranking (SI Score ≥ 40) with no judgment applied. They are the lowest-conviction picks on the site. Daily levels now use a 1.0 ATR stop and 1.5 ATR target. Accenture and General Mills report before today's open and Micron and Nike after the close; none is in this list.",
          "chartSkipped": {}
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25666.7,
          "summary": "Risk-on: the Nifty 50 closed at 25,666.70 on 2026-12-16 (-0.9%), above its rising 50-day (24,383) and 200-day (24,011) averages. This is a Chart-only list (CRITERIA §10): no stock had a fresh catalyst we could confirm, so these are the top 3 of the new pullback ranking (SI Score ≥ 40) with no judgment applied. They are the lowest-conviction picks on the site.",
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
          "refPrice": 196.49,
          "refDate": "2026-12-16",
          "buyLow": 196.11,
          "buyHigh": 196.68,
          "target": 199.34,
          "stop": 194.43,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 55 pts more than the S&P 500 over 3 months with a rising 50-day average, 0.3% below its 52-week high (ranked #1 by the pullback score; SI Score 96).",
          "reasons": [
            "Trend: closed at $196.49 on 2026-12-16 (+0.1% that day), above a rising 50-day average ($195.29) and 0.3% below its 52-week high.",
            "Relative strength: +54.8 pts vs the S&P 500 over 3 months and +6.0 pts over 1 month.",
            "Position: 0.2 ATR above its 20-day average ($196.29); typical daily move (ATR) 0.5% of price."
          ],
          "data": [
            [
              "Close (12/16)",
              "$196.49"
            ],
            [
              "3-month vs index",
              "+54.8 pts"
            ],
            [
              "From 52-week high",
              "-0.3%"
            ],
            [
              "SI Score",
              "96"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – PTC Inc. (PTC) quote",
              "https://finance.yahoo.com/quote/PTC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 196.49,
            "date": "2026-12-16",
            "researchPrice": 196.49,
            "researchDate": "2026-12-16",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $273M (min $50M), price $196.49"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $196.29"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+81.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 0.48% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 0.48,
            "sma20": 196.29,
            "sma50": 195.29,
            "sma200": 153.2,
            "rs1m": 8.9,
            "rs3m": 54.87,
            "fromHigh52": -0.33,
            "fromLow52": 81.1,
            "avgValue20": 272759311,
            "extAtr": 0.21
          }
        },
        {
          "market": "US",
          "symbol": "TSN",
          "yahoo": "TSN",
          "name": "Tyson Foods",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 63.33,
          "refDate": "2026-12-16",
          "buyLow": 62.71,
          "buyHigh": 63.64,
          "target": 65.5,
          "stop": 61.62,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 30 pts more than the S&P 500 over 3 months with a rising 50-day average, 8.8% below its 52-week high (ranked #2 by the pullback score; SI Score 51).",
          "reasons": [
            "Trend: closed at $63.33 on 2026-12-16 (-0.1% that day), above a rising 50-day average ($59.47) and 8.8% below its 52-week high.",
            "Relative strength: +29.9 pts vs the S&P 500 over 3 months and +5.0 pts over 1 month.",
            "Position: 0.0 ATR above its 20-day average ($63.29); typical daily move (ATR) 2.5% of price."
          ],
          "data": [
            [
              "Close (12/16)",
              "$63.33"
            ],
            [
              "3-month vs index",
              "+29.9 pts"
            ],
            [
              "From 52-week high",
              "-8.8%"
            ],
            [
              "SI Score",
              "51"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Tyson Foods (TSN) quote",
              "https://finance.yahoo.com/quote/TSN/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 63.33,
            "date": "2026-12-16",
            "researchPrice": 63.33,
            "researchDate": "2026-12-16",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $257M (min $50M), price $63.33"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $63.29"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+26.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.45% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.45,
            "sma20": 63.29,
            "sma50": 59.47,
            "sma200": 59.38,
            "rs1m": 7.87,
            "rs3m": 29.9,
            "fromHigh52": -8.85,
            "fromLow52": 26.76,
            "avgValue20": 257333307,
            "extAtr": 0.02
          }
        },
        {
          "market": "US",
          "symbol": "SN",
          "yahoo": "SN",
          "name": "SharkNinja",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 242.65,
          "refDate": "2026-12-16",
          "buyLow": 238.94,
          "buyHigh": 244.5,
          "target": 254.41,
          "stop": 233.26,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 55 pts more than the S&P 500 over 3 months with a rising 50-day average, 9.9% below its 52-week high (ranked #3 by the pullback score; SI Score 75).",
          "reasons": [
            "Trend: closed at $242.65 on 2026-12-16 (-0.3% that day), above a rising 50-day average ($219.32) and 9.9% below its 52-week high.",
            "Relative strength: +54.7 pts vs the S&P 500 over 3 months and +14.6 pts over 1 month.",
            "Position: 0.2 ATR above its 20-day average ($240.88); typical daily move (ATR) 3.8% of price."
          ],
          "data": [
            [
              "Close (12/16)",
              "$242.65"
            ],
            [
              "3-month vs index",
              "+54.7 pts"
            ],
            [
              "From 52-week high",
              "-9.9%"
            ],
            [
              "SI Score",
              "75"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – SharkNinja (SN) quote",
              "https://finance.yahoo.com/quote/SN/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 242.65,
            "date": "2026-12-16",
            "researchPrice": 242.65,
            "researchDate": "2026-12-16",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $642M (min $50M), price $242.65"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $240.88"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +17.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+150.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.82% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.82,
            "sma20": 240.88,
            "sma50": 219.32,
            "sma200": 160.24,
            "rs1m": 17.51,
            "rs3m": 54.75,
            "fromHigh52": -9.91,
            "fromLow52": 150.52,
            "avgValue20": 641831677,
            "extAtr": 0.19
          }
        },
        {
          "market": "IN",
          "symbol": "DLF",
          "yahoo": "DLF.NS",
          "name": "DLF Ltd.",
          "sector": "Realty",
          "currency": "INR",
          "refPrice": 797.0,
          "refDate": "2026-12-16",
          "buyLow": 789.45,
          "buyHigh": 800.75,
          "target": 823.4,
          "stop": 776.25,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 14 pts more than the Nifty 50 over 3 months with a rising 50-day average, 2.3% below its 52-week high (ranked #1 by the pullback score; SI Score 77).",
          "reasons": [
            "Trend: closed at ₹797.00 on 2026-12-16 (-1.6% that day), above a rising 50-day average (₹734.53) and 2.3% below its 52-week high.",
            "Relative strength: +14.0 pts vs the Nifty 50 over 3 months and +4.1 pts over 1 month.",
            "Position: 0.1 ATR above its 20-day average (₹795.07); typical daily move (ATR) 2.4% of price."
          ],
          "data": [
            [
              "Close (12/16)",
              "₹797.00"
            ],
            [
              "3-month vs index",
              "+14.0 pts"
            ],
            [
              "From 52-week high",
              "-2.3%"
            ],
            [
              "SI Score",
              "77"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – DLF Ltd. (DLF.NS) quote",
              "https://finance.yahoo.com/quote/DLF.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 797.0,
            "date": "2026-12-16",
            "researchPrice": 797.0,
            "researchDate": "2026-12-16",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹210 cr (min ₹100 cr), price ₹797.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹795.07"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +4.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+62.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.37% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.37,
            "sma20": 795.07,
            "sma50": 734.53,
            "sma200": 646.6,
            "rs1m": 4.11,
            "rs3m": 13.96,
            "fromHigh52": -2.33,
            "fromLow52": 62.85,
            "avgValue20": 2097341683,
            "extAtr": 0.1
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12602.0,
          "refDate": "2026-12-16",
          "buyLow": 12474.45,
          "buyHigh": 12665.8,
          "target": 13048.5,
          "stop": 12251.15,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 25 pts more than the Nifty 50 over 3 months with a rising 50-day average, 3.4% below its 52-week high (ranked #2 by the pullback score; SI Score 87).",
          "reasons": [
            "Trend: closed at ₹12,602.00 on 2026-12-16 (-2.5% that day), above a rising 50-day average (₹10,786.99) and 3.4% below its 52-week high.",
            "Relative strength: +25.5 pts vs the Nifty 50 over 3 months and +12.2 pts over 1 month.",
            "Position: 1.3 ATR above its 20-day average (₹12,193.08); typical daily move (ATR) 2.5% of price."
          ],
          "data": [
            [
              "Close (12/16)",
              "₹12,602.00"
            ],
            [
              "3-month vs index",
              "+25.5 pts"
            ],
            [
              "From 52-week high",
              "-3.4%"
            ],
            [
              "SI Score",
              "87"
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
            "close": 12602.0,
            "date": "2026-12-16",
            "researchPrice": 12602.0,
            "researchDate": "2026-12-16",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹734 cr (min ₹100 cr), price ₹12,602.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12193.08"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +12.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+123.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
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
            "sma20": 12193.08,
            "sma50": 10786.99,
            "sma200": 8163.8,
            "rs1m": 12.25,
            "rs3m": 25.49,
            "fromHigh52": -3.35,
            "fromLow52": 123.14,
            "avgValue20": 7336792831,
            "extAtr": 1.28
          }
        },
        {
          "market": "IN",
          "symbol": "INDHOTEL",
          "yahoo": "INDHOTEL.NS",
          "name": "Indian Hotels Co. Ltd.",
          "sector": "Consumer Services",
          "currency": "INR",
          "refPrice": 907.0,
          "refDate": "2026-12-16",
          "buyLow": 898.35,
          "buyHigh": 911.3,
          "target": 937.25,
          "stop": 883.2,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 17 pts more than the Nifty 50 over 3 months with a rising 50-day average, 2.9% below its 52-week high (ranked #3 by the pullback score; SI Score 90).",
          "reasons": [
            "Trend: closed at ₹907.00 on 2026-12-16 (-0.5% that day), above a rising 50-day average (₹841.88) and 2.9% below its 52-week high.",
            "Relative strength: +16.5 pts vs the Nifty 50 over 3 months and +0.9 pts over 1 month.",
            "Position: 0.1 ATR above its 20-day average (₹904.63); typical daily move (ATR) 2.4% of price."
          ],
          "data": [
            [
              "Close (12/16)",
              "₹907.00"
            ],
            [
              "3-month vs index",
              "+16.5 pts"
            ],
            [
              "From 52-week high",
              "-2.9%"
            ],
            [
              "SI Score",
              "90"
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
            "close": 907.0,
            "date": "2026-12-16",
            "researchPrice": 907.0,
            "researchDate": "2026-12-16",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹294 cr (min ₹100 cr), price ₹907.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹904.63"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +0.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+60.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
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
            "sma20": 904.63,
            "sma50": 841.88,
            "sma200": 724.34,
            "rs1m": 0.88,
            "rs3m": 16.54,
            "fromHigh52": -2.9,
            "fromLow52": 60.53,
            "avgValue20": 2940704957,
            "extAtr": 0.11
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
        ]
      ]
    },
    {
      "id": "2026-12-16-daily",
      "horizon": "daily",
      "date": "2026-12-16",
      "horizonDays": 1,
      "expires": "2026-12-16",
      "criteriaVersion": "2026-09-30",
      "auto": true,
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 6893.46,
          "summary": "Risk-off: the S&P 500 closed at 6,893.46 on 2026-12-15 (-1.3%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the momentum ranking with no news check. They are the lowest-conviction picks on the site. Learned rule in force: daily target 1.12.",
          "chartSkipped": {}
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25900.6,
          "summary": "Risk-on: the Nifty 50 closed at 25,900.60 on 2026-12-15 (-0.1%). This is an automatic Chart-only list (CRITERIA §10): no researched list was published today, so the free scheduled job lists the top 3 of the momentum ranking with no news check. They are the lowest-conviction picks on the site. NSE surveillance (ASM/GSM) and F&O-ban lists are not checked by the automatic run.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "SN",
          "yahoo": "SN",
          "name": "SharkNinja",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 243.33,
          "refDate": "2026-12-15",
          "buyLow": 239.56,
          "buyHigh": 245.21,
          "target": 252.98,
          "stop": 235.32,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 51 pts more than the S&P 500 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at $243.33 on 2026-12-15, above a rising 50-day average ($218.16).",
            "Relative strength: +51.3 pts vs the S&P 500 over 3 months and +16.3 pts over 1 month.",
            "Position: 0.4 ATR above its 20-day average ($239.75), not stretched."
          ],
          "data": [
            [
              "Close (12/15)",
              "$243.33"
            ],
            [
              "3-month vs index",
              "+51.3 pts"
            ],
            [
              "1-month vs index",
              "+16.3 pts"
            ],
            [
              "vs 20-day avg",
              "+0.4 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – SharkNinja (SN) quote",
              "https://finance.yahoo.com/quote/SN/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 243.33,
            "date": "2026-12-15",
            "researchPrice": 243.33,
            "researchDate": "2026-12-15",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $637M (min $50M), price $243.33"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $239.75"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +16.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+151.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.87% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.87,
            "sma20": 239.75,
            "sma50": 218.16,
            "sma200": 159.61,
            "rs1m": 16.32,
            "rs3m": 51.29,
            "fromHigh52": -9.65,
            "fromLow52": 151.22,
            "avgValue20": 637487926,
            "extAtr": 0.38
          }
        },
        {
          "market": "US",
          "symbol": "PTC",
          "yahoo": "PTC",
          "name": "PTC Inc.",
          "sector": "Information Technology",
          "currency": "USD",
          "refPrice": 196.3,
          "refDate": "2026-12-15",
          "buyLow": 195.92,
          "buyHigh": 196.49,
          "target": 199.15,
          "stop": 194.24,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 58 pts more than the S&P 500 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at $196.30 on 2026-12-15, above a rising 50-day average ($195.22).",
            "Relative strength: +58.4 pts vs the S&P 500 over 3 months and +9.0 pts over 1 month.",
            "Position: 0.1 ATR above its 20-day average ($196.25), not stretched."
          ],
          "data": [
            [
              "Close (12/15)",
              "$196.30"
            ],
            [
              "3-month vs index",
              "+58.4 pts"
            ],
            [
              "1-month vs index",
              "+9.0 pts"
            ],
            [
              "vs 20-day avg",
              "+0.1 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – PTC Inc. (PTC) quote",
              "https://finance.yahoo.com/quote/PTC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 196.3,
            "date": "2026-12-15",
            "researchPrice": 196.3,
            "researchDate": "2026-12-15",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $282M (min $50M), price $196.3"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $196.25"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+80.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 0.49% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 0.49,
            "sma20": 196.25,
            "sma50": 195.22,
            "sma200": 153.04,
            "rs1m": 8.99,
            "rs3m": 58.38,
            "fromHigh52": -0.43,
            "fromLow52": 80.92,
            "avgValue20": 281694849,
            "extAtr": 0.06
          }
        },
        {
          "market": "US",
          "symbol": "BIIB",
          "yahoo": "BIIB",
          "name": "Biogen",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 294.4,
          "refDate": "2026-12-15",
          "buyLow": 290.32,
          "buyHigh": 296.44,
          "target": 304.85,
          "stop": 285.74,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 45 pts more than the S&P 500 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at $294.40 on 2026-12-15, above a rising 50-day average ($256.32).",
            "Relative strength: +45.0 pts vs the S&P 500 over 3 months and +25.0 pts over 1 month.",
            "Position: 1.8 ATR above its 20-day average ($276.57), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/15)",
              "$294.40"
            ],
            [
              "3-month vs index",
              "+45.0 pts"
            ],
            [
              "1-month vs index",
              "+25.0 pts"
            ],
            [
              "vs 20-day avg",
              "+1.8 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Biogen (BIIB) quote",
              "https://finance.yahoo.com/quote/BIIB/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 294.4,
            "date": "2026-12-15",
            "researchPrice": 294.4,
            "researchDate": "2026-12-15",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $419M (min $50M), price $294.4"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $276.57"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +25.0 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+83.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.8 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.46% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.46,
            "sma20": 276.57,
            "sma50": 256.32,
            "sma200": 214.08,
            "rs1m": 25.02,
            "rs3m": 45.01,
            "fromHigh52": -5.29,
            "fromLow52": 83.59,
            "avgValue20": 418986657,
            "extAtr": 1.75
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12920.0,
          "refDate": "2026-12-15",
          "buyLow": 12799.05,
          "buyHigh": 12980.5,
          "target": 13267.75,
          "stop": 12662.95,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 27 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹12,920.00 on 2026-12-15, above a rising 50-day average (₹10,719.93).",
            "Relative strength: +26.6 pts vs the Nifty 50 over 3 months and +9.9 pts over 1 month.",
            "Position: 2.6 ATR above its 20-day average (₹12,120.48), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/15)",
              "₹12,920.00"
            ],
            [
              "3-month vs index",
              "+26.6 pts"
            ],
            [
              "1-month vs index",
              "+9.9 pts"
            ],
            [
              "vs 20-day avg",
              "+2.6 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Divi's Laboratories Ltd. (DIVISLAB.NS) quote",
              "https://finance.yahoo.com/quote/DIVISLAB.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 12920.0,
            "date": "2026-12-15",
            "researchPrice": 12920.0,
            "researchDate": "2026-12-15",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹742 cr (min ₹100 cr), price ₹12,920.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12120.48"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+128.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.34% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.34,
            "sma20": 12120.48,
            "sma50": 10719.93,
            "sma200": 8132.24,
            "rs1m": 10.42,
            "rs3m": 26.22,
            "fromHigh52": -0.54,
            "fromLow52": 128.77,
            "avgValue20": 7420531837,
            "extAtr": 2.64
          }
        },
        {
          "market": "IN",
          "symbol": "GLENMARK",
          "yahoo": "GLENMARK.NS",
          "name": "Glenmark Pharmaceuticals Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 3083.1,
          "refDate": "2026-12-15",
          "buyLow": 3045.05,
          "buyHigh": 3102.1,
          "target": 3192.45,
          "stop": 3002.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 17 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹3,083.10 on 2026-12-15, above a rising 50-day average (₹2,558.24).",
            "Relative strength: +17.3 pts vs the Nifty 50 over 3 months and +13.8 pts over 1 month.",
            "Position: 2.4 ATR above its 20-day average (₹2,854.50), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/15)",
              "₹3,083.10"
            ],
            [
              "3-month vs index",
              "+17.3 pts"
            ],
            [
              "1-month vs index",
              "+13.8 pts"
            ],
            [
              "vs 20-day avg",
              "+2.4 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Glenmark Pharmaceuticals Ltd. (GLENMARK.NS) quote",
              "https://finance.yahoo.com/quote/GLENMARK.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 3083.1,
            "date": "2026-12-15",
            "researchPrice": 3083.1,
            "researchDate": "2026-12-15",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹221 cr (min ₹100 cr), price ₹3,083.1"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2854.5"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +14.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+67.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.08% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.08,
            "sma20": 2854.5,
            "sma50": 2558.24,
            "sma200": 2338.28,
            "rs1m": 14.28,
            "rs3m": 16.99,
            "fromHigh52": -0.64,
            "fromLow52": 67.38,
            "avgValue20": 2209321092,
            "extAtr": 2.4
          }
        },
        {
          "market": "IN",
          "symbol": "MAHABANK",
          "yahoo": "MAHABANK.NS",
          "name": "Bank of Maharashtra",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 104.26,
          "refDate": "2026-12-15",
          "buyLow": 102.85,
          "buyHigh": 104.95,
          "target": 108.35,
          "stop": 101.25,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 13 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹104.26 on 2026-12-15, above a rising 50-day average (₹89.50).",
            "Relative strength: +13.3 pts vs the Nifty 50 over 3 months and +10.7 pts over 1 month.",
            "Position: 1.2 ATR above its 20-day average (₹99.85), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/15)",
              "₹104.26"
            ],
            [
              "3-month vs index",
              "+13.3 pts"
            ],
            [
              "1-month vs index",
              "+10.7 pts"
            ],
            [
              "vs 20-day avg",
              "+1.2 ATR"
            ]
          ],
          "watch": "Chart-only, picked automatically: no news check was done, so look for company news before buying, and size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Bank of Maharashtra (MAHABANK.NS) quote",
              "https://finance.yahoo.com/quote/MAHABANK.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 104.26,
            "date": "2026-12-15",
            "researchPrice": 104.26,
            "researchDate": "2026-12-15",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹260 cr (min ₹100 cr), price ₹104.26"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹99.85"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.2 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+87.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.42% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.68 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.42,
            "sma20": 99.85,
            "sma50": 89.5,
            "sma200": 81.38,
            "rs1m": 11.2,
            "rs3m": 12.93,
            "fromHigh52": -3.07,
            "fromLow52": 87.82,
            "avgValue20": 2600438402,
            "extAtr": 1.24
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
        ]
      ]
    },
    {
      "id": "2026-12-15-daily",
      "horizon": "daily",
      "date": "2026-12-15",
      "horizonDays": 1,
      "expires": "2026-12-15",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 6984.58,
          "summary": "Risk-off: the S&P 500 closed at 6,984.58 on 2026-12-14 (−1.2%), below its 50-day (7,495) and 200-day (7,375) averages. This is a Plan B list (max 3 in risk-off): no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). Only 60 stocks passed the daily screen. The learned daily US target (1.12 ATR) is in force. Accenture, Micron, Nike and General Mills report on 17 Dec."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25931.5,
          "summary": "Risk-on: the Nifty 50 closed at 25,931.50 on 2026-12-14 (flat), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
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
          "refPrice": 196.45,
          "refDate": "2026-12-14",
          "buyLow": 196.05,
          "buyHigh": 196.65,
          "target": 199.29,
          "stop": 194.39,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a design-software leader sitting right on its 20-day average.",
          "reasons": [
            "Up 55.9 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $196.45 on 2026-12-14, 0.2 ATR above its 20-day average ($196.25).",
            "Rose 0.1% on 14 Dec while the S&P 500 fell 1.2% to 6,984.58; it is up about 56 pts on the S&P 500 over 3 months."
          ],
          "data": [
            [
              "Close (12/14)",
              "$196.45"
            ],
            [
              "3-month vs index",
              "+55.9 pts"
            ],
            [
              "20-day avg",
              "$196.25"
            ],
            [
              "14/12 move",
              "+0.1%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Accenture, Micron, Nike and General Mills report on 17 Dec, which can move the wider market later this week. Its buy zone is very narrow.",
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
            "close": 196.45,
            "date": "2026-12-14",
            "researchPrice": 196.45,
            "researchDate": "2026-12-14",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $283M (min $50M), price $196.45"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $196.25"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.1 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+81.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 0.51% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 0.51,
            "sma20": 196.25,
            "sma50": 195.14,
            "sma200": 152.85,
            "rs1m": 8.11,
            "rs3m": 55.9,
            "fromHigh52": -0.36,
            "fromLow52": 81.06,
            "avgValue20": 283089183,
            "extAtr": 0.2
          }
        },
        {
          "market": "US",
          "symbol": "DLTR",
          "yahoo": "DLTR",
          "name": "Dollar Tree",
          "sector": "Consumer Staples",
          "currency": "USD",
          "refPrice": 145.93,
          "refDate": "2026-12-14",
          "buyLow": 143.72,
          "buyHigh": 147.04,
          "target": 151.6,
          "stop": 141.23,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a discount-retail leader sitting right on its 20-day average.",
          "reasons": [
            "Up 37.3 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $145.93 on 2026-12-14, 0.0 ATR above its 20-day average ($145.83).",
            "Fell 1.3% on 14 Dec as the S&P 500 fell 1.2% to 6,984.58; discount retailers tend to hold up when shoppers trade down."
          ],
          "data": [
            [
              "Close (12/14)",
              "$145.93"
            ],
            [
              "3-month vs index",
              "+37.3 pts"
            ],
            [
              "20-day avg",
              "$145.83"
            ],
            [
              "14/12 move",
              "-1.3%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Accenture, Micron, Nike and General Mills report on 17 Dec, which can move the wider market later this week.",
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
            "close": 145.93,
            "date": "2026-12-14",
            "researchPrice": 145.93,
            "researchDate": "2026-12-14",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $372M (min $50M), price $145.93"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $145.83"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+69.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.79% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.79,
            "sma20": 145.83,
            "sma50": 135.29,
            "sma200": 119.22,
            "rs1m": 11.31,
            "rs3m": 37.3,
            "fromHigh52": -7.05,
            "fromLow52": 69.92,
            "avgValue20": 371985190,
            "extAtr": 0.02
          }
        },
        {
          "market": "US",
          "symbol": "CBOE",
          "yahoo": "CBOE",
          "name": "Cboe Global Markets",
          "sector": "Financials",
          "currency": "USD",
          "refPrice": 367.36,
          "refDate": "2026-12-14",
          "buyLow": 362.98,
          "buyHigh": 369.55,
          "target": 378.57,
          "stop": 358.06,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): an exchange operator sitting exactly on its 20-day average as volatility rises.",
          "reasons": [
            "Up 43.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $367.36 on 2026-12-14, 0.0 ATR above its 20-day average ($367.34).",
            "Fell 1.9% on 14 Dec as the S&P 500 fell 1.2% to 6,984.58; exchange volumes typically rise when markets swing."
          ],
          "data": [
            [
              "Close (12/14)",
              "$367.36"
            ],
            [
              "3-month vs index",
              "+43.8 pts"
            ],
            [
              "20-day avg",
              "$367.34"
            ],
            [
              "14/12 move",
              "-1.9%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Accenture, Micron, Nike and General Mills report on 17 Dec, which can move the wider market later this week.",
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
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 367.36,
            "date": "2026-12-14",
            "researchPrice": 367.36,
            "researchDate": "2026-12-14",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $363M (min $50M), price $367.36"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $367.34"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+61.7% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.0 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.98% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.98,
            "sma20": 367.34,
            "sma50": 342.2,
            "sma200": 305.58,
            "rs1m": 7.6,
            "rs3m": 43.76,
            "fromHigh52": -6.13,
            "fromLow52": 61.73,
            "avgValue20": 362970979,
            "extAtr": 0.0
          }
        },
        {
          "market": "IN",
          "symbol": "DIVISLAB",
          "yahoo": "DIVISLAB.NS",
          "name": "Divi's Laboratories Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 12895.0,
          "refDate": "2026-12-14",
          "buyLow": 12769.3,
          "buyHigh": 12957.85,
          "target": 13256.4,
          "stop": 12627.85,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 25 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹12,895.00 on 2026-12-14, above a rising 50-day average (₹10,647.36).",
            "Relative strength: +25.2 pts vs the Nifty 50 over 3 months and +9.8 pts over 1 month.",
            "Position: 2.8 ATR above its 20-day average (₹12,028.48), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/14)",
              "₹12,895.00"
            ],
            [
              "3-month vs index",
              "+25.2 pts"
            ],
            [
              "1-month vs index",
              "+9.8 pts"
            ],
            [
              "vs 20-day avg",
              "+2.8 ATR"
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
            "close": 12895.0,
            "date": "2026-12-14",
            "researchPrice": 12895.0,
            "researchDate": "2026-12-14",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹762 cr (min ₹100 cr), price ₹12,895.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹12028.48"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+128.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.8 ATR from 20-day avg (max +3.0)"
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
            "sma20": 12028.48,
            "sma50": 10647.36,
            "sma200": 8099.13,
            "rs1m": 9.78,
            "rs3m": 25.24,
            "fromHigh52": -0.73,
            "fromLow52": 128.33,
            "avgValue20": 7616686967,
            "extAtr": 2.76
          }
        },
        {
          "market": "IN",
          "symbol": "BANKINDIA",
          "yahoo": "BANKINDIA.NS",
          "name": "Bank of India",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 173.11,
          "refDate": "2026-12-14",
          "buyLow": 170.8,
          "buyHigh": 174.25,
          "target": 179.75,
          "stop": 168.2,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 12 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹173.11 on 2026-12-14, above a rising 50-day average (₹147.96).",
            "Relative strength: +12.1 pts vs the Nifty 50 over 3 months and +11.8 pts over 1 month.",
            "Position: 1.2 ATR above its 20-day average (₹166.28), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/14)",
              "₹173.11"
            ],
            [
              "3-month vs index",
              "+12.1 pts"
            ],
            [
              "1-month vs index",
              "+11.8 pts"
            ],
            [
              "vs 20-day avg",
              "+1.2 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Bank of India (BANKINDIA.NS) quote",
              "https://finance.yahoo.com/quote/BANKINDIA.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 173.11,
            "date": "2026-12-14",
            "researchPrice": 173.11,
            "researchDate": "2026-12-14",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹255 cr (min ₹100 cr), price ₹173.11"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹166.28"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+40.0% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.34% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.34,
            "sma20": 166.28,
            "sma50": 147.96,
            "sma200": 145.86,
            "rs1m": 11.83,
            "rs3m": 12.05,
            "fromHigh52": -5.92,
            "fromLow52": 40.01,
            "avgValue20": 2546070457,
            "extAtr": 1.18
          }
        },
        {
          "market": "IN",
          "symbol": "MAHABANK",
          "yahoo": "MAHABANK.NS",
          "name": "Bank of Maharashtra",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 103.98,
          "refDate": "2026-12-14",
          "buyLow": 102.5,
          "buyHigh": 104.7,
          "target": 108.2,
          "stop": 100.9,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 12 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹103.98 on 2026-12-14, above a rising 50-day average (₹89.01).",
            "Relative strength: +12.3 pts vs the Nifty 50 over 3 months and +10.8 pts over 1 month.",
            "Position: 1.3 ATR above its 20-day average (₹99.24), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/14)",
              "₹103.98"
            ],
            [
              "3-month vs index",
              "+12.3 pts"
            ],
            [
              "1-month vs index",
              "+10.8 pts"
            ],
            [
              "vs 20-day avg",
              "+1.3 ATR"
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
            "close": 103.98,
            "date": "2026-12-14",
            "researchPrice": 103.98,
            "researchDate": "2026-12-14",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹255 cr (min ₹100 cr), price ₹103.98"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹99.24"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +10.8 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+87.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+1.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.51% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.70 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.51,
            "sma20": 99.24,
            "sma50": 89.01,
            "sma200": 81.19,
            "rs1m": 10.78,
            "rs3m": 12.3,
            "fromHigh52": -3.33,
            "fromLow52": 87.32,
            "avgValue20": 2553125437,
            "extAtr": 1.3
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
      "id": "2026-12-14-daily",
      "horizon": "daily",
      "date": "2026-12-14",
      "horizonDays": 1,
      "expires": "2026-12-14",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7066.17,
          "summary": "Risk-off: the S&P 500 closed at 7,066.17 on 2026-12-11 (+0.3%), below its 50-day (7,510) and 200-day (7,374) averages. This is a Plan B list (max 3 in risk-off): no screen stock had a fresh catalyst for today, so these are 3-month leaders resting near their 20-day averages ('setup' basis). The learned daily US target (1.12 ATR) is in force. Accenture, Micron, Nike and General Mills report on 17 Dec."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25921.8,
          "summary": "Risk-on: the Nifty 50 closed at 25,921.80 on 2026-12-11 (+0.8%), still above its rising 50- and 200-day averages. This is a Chart-only list (CRITERIA §10): no stock had fresh news and fewer than 3 met the Plan B limits, so these are the top 3 of the momentum ranking with no judgment applied. They are the lowest-conviction picks on the site.",
          "chartSkipped": {}
        }
      },
      "picks": [
        {
          "market": "US",
          "symbol": "SN",
          "yahoo": "SN",
          "name": "SharkNinja",
          "sector": "Consumer Discretionary",
          "currency": "USD",
          "refPrice": 241.23,
          "refDate": "2026-12-11",
          "buyLow": 237.46,
          "buyHigh": 243.11,
          "target": 250.89,
          "stop": 233.22,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): the strongest 3-month leader in the screen, now back within 1 ATR of its 20-day average.",
          "reasons": [
            "Up 49.5 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $241.23 on 2026-12-11, 0.3 ATR above its 20-day average ($238.11).",
            "Fell 2.3% on 11 Dec while the S&P 500 edged up 0.3% to 7,066.17; it is up about 50 pts on the S&P 500 over 3 months after a strong Q3 and new product launches."
          ],
          "data": [
            [
              "Close (12/11)",
              "$241.23"
            ],
            [
              "3-month vs index",
              "+49.5 pts"
            ],
            [
              "20-day avg",
              "$238.11"
            ],
            [
              "11/12 move",
              "-2.3%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Accenture, Micron, Nike and General Mills report on 17 Dec, which can move the wider market later this week.",
          "sources": [
            [
              "Yahoo Finance – SharkNinja (SN) quote",
              "https://finance.yahoo.com/quote/SN/"
            ],
            [
              "SharkNinja – Investor relations",
              "https://ir.sharkninja.com/"
            ],
            [
              "Yahoo Finance – S&P 500 (^GSPC) quote",
              "https://finance.yahoo.com/quote/%5EGSPC/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 241.23,
            "date": "2026-12-11",
            "researchPrice": 241.23,
            "researchDate": "2026-12-11",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $630M (min $50M), price $241.23"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $238.11"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +13.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+149.1% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.91% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.91,
            "sma20": 238.11,
            "sma50": 215.82,
            "sma200": 158.41,
            "rs1m": 13.56,
            "rs3m": 49.49,
            "fromHigh52": -10.43,
            "fromLow52": 149.05,
            "avgValue20": 629745554,
            "extAtr": 0.33
          }
        },
        {
          "market": "US",
          "symbol": "DD",
          "yahoo": "DD",
          "name": "DuPont",
          "sector": "Industrials",
          "currency": "USD",
          "refPrice": 154.78,
          "refDate": "2026-12-11",
          "buyLow": 153.07,
          "buyHigh": 155.64,
          "target": 159.17,
          "stop": 151.14,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a materials leader sitting right on its 20-day average.",
          "reasons": [
            "Up 31.8 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $154.78 on 2026-12-11, 0.2 ATR above its 20-day average ($154.08).",
            "Rose 1.8% on 11 Dec as the S&P 500 edged up 0.3% to 7,066.17; it has held its 3-month gains through the market pullback."
          ],
          "data": [
            [
              "Close (12/11)",
              "$154.78"
            ],
            [
              "3-month vs index",
              "+31.8 pts"
            ],
            [
              "20-day avg",
              "$154.08"
            ],
            [
              "11/12 move",
              "+1.8%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Accenture, Micron, Nike and General Mills report on 17 Dec, which can move the wider market later this week.",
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
            "close": 154.78,
            "date": "2026-12-11",
            "researchPrice": 154.78,
            "researchDate": "2026-12-11",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $206M (min $50M), price $154.78"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $154.08"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+28.4% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.2 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.77% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.77,
            "sma20": 154.08,
            "sma50": 144.78,
            "sma200": 140.17,
            "rs1m": 6.73,
            "rs3m": 31.8,
            "fromHigh52": -4.81,
            "fromLow52": 28.41,
            "avgValue20": 206196790,
            "extAtr": 0.16
          }
        },
        {
          "market": "US",
          "symbol": "EW",
          "yahoo": "EW",
          "name": "Edwards Lifesciences",
          "sector": "Health Care",
          "currency": "USD",
          "refPrice": 105.83,
          "refDate": "2026-12-11",
          "buyLow": 104.86,
          "buyHigh": 106.32,
          "target": 108.32,
          "stop": 103.77,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "setup",
          "thesis": "Plan B (setup): a heart-valve leader sitting right on its 20-day average.",
          "reasons": [
            "Up 31.0 pts vs the S&P 500 over 3 months with a rising 50-day average.",
            "Closed at $105.83 on 2026-12-11, 0.1 ATR above its 20-day average ($105.65).",
            "Rose 0.7% on 11 Dec as the S&P 500 edged up 0.3% to 7,066.17; health care has held up better than the index this month."
          ],
          "data": [
            [
              "Close (12/11)",
              "$105.83"
            ],
            [
              "3-month vs index",
              "+31.0 pts"
            ],
            [
              "20-day avg",
              "$105.65"
            ],
            [
              "11/12 move",
              "+0.7%"
            ]
          ],
          "watch": "Plan B: no fresh stock-specific news, so size it smaller. Skip if it opens outside the buy zone. Accenture, Micron, Nike and General Mills report on 17 Dec, which can move the wider market later this week.",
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
            "close": 105.83,
            "date": "2026-12-11",
            "researchPrice": 105.83,
            "researchDate": "2026-12-11",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $397M (min $50M), price $105.83"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $105.65"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+41.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.29% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.29,
            "sma20": 105.65,
            "sma50": 97.47,
            "sma200": 88.77,
            "rs1m": 7.28,
            "rs3m": 31.02,
            "fromHigh52": -2.85,
            "fromLow52": 41.75,
            "avgValue20": 397159526,
            "extAtr": 0.08
          }
        },
        {
          "market": "IN",
          "symbol": "LAURUSLABS",
          "yahoo": "LAURUSLABS.NS",
          "name": "Laurus Labs Ltd.",
          "sector": "Healthcare",
          "currency": "INR",
          "refPrice": 2724.0,
          "refDate": "2026-12-11",
          "buyLow": 2692.55,
          "buyHigh": 2739.75,
          "target": 2814.45,
          "stop": 2657.15,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 30 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #1 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹2,724.00 on 2026-12-11, above a rising 50-day average (₹2,291.64).",
            "Relative strength: +30.2 pts vs the Nifty 50 over 3 months and +9.5 pts over 1 month.",
            "Position: 2.7 ATR above its 20-day average (₹2,511.80), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/11)",
              "₹2,724.00"
            ],
            [
              "3-month vs index",
              "+30.2 pts"
            ],
            [
              "1-month vs index",
              "+9.5 pts"
            ],
            [
              "vs 20-day avg",
              "+2.7 ATR"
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
            "close": 2724.0,
            "date": "2026-12-11",
            "researchPrice": 2724.0,
            "researchDate": "2026-12-11",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹637 cr (min ₹100 cr), price ₹2,724.0"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹2511.8"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +9.5 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+196.8% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.7 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.89% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.89,
            "sma20": 2511.8,
            "sma50": 2291.64,
            "sma200": 1653.62,
            "rs1m": 9.5,
            "rs3m": 30.23,
            "fromHigh52": -1.89,
            "fromLow52": 196.75,
            "avgValue20": 6374212804,
            "extAtr": 2.7
          }
        },
        {
          "market": "IN",
          "symbol": "PNB",
          "yahoo": "PNB.NS",
          "name": "Punjab National Bank",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 150.95,
          "refDate": "2026-12-11",
          "buyLow": 149.25,
          "buyHigh": 151.8,
          "target": 155.9,
          "stop": 147.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 20 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #2 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹150.95 on 2026-12-11, above a rising 50-day average (₹132.15).",
            "Relative strength: +20.4 pts vs the Nifty 50 over 3 months and +6.4 pts over 1 month.",
            "Position: 0.3 ATR above its 20-day average (₹149.57), not stretched."
          ],
          "data": [
            [
              "Close (12/11)",
              "₹150.95"
            ],
            [
              "3-month vs index",
              "+20.4 pts"
            ],
            [
              "1-month vs index",
              "+6.4 pts"
            ],
            [
              "vs 20-day avg",
              "+0.3 ATR"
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
            "close": 150.95,
            "date": "2026-12-11",
            "researchPrice": 150.95,
            "researchDate": "2026-12-11",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹532 cr (min ₹100 cr), price ₹150.95"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹149.57"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +6.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+53.2% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.3 ATR from 20-day avg (max +3.0)"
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
            "sma20": 149.57,
            "sma50": 132.15,
            "sma200": 116.89,
            "rs1m": 6.36,
            "rs3m": 20.45,
            "fromHigh52": -3.54,
            "fromLow52": 53.25,
            "avgValue20": 5324664379,
            "extAtr": 0.32
          }
        },
        {
          "market": "IN",
          "symbol": "BANKINDIA",
          "yahoo": "BANKINDIA.NS",
          "name": "Bank of India",
          "sector": "Financial Services",
          "currency": "INR",
          "refPrice": 179.1,
          "refDate": "2026-12-11",
          "buyLow": 176.85,
          "buyHigh": 180.25,
          "target": 185.6,
          "stop": 174.3,
          "risk": "Medium",
          "planB": true,
          "planBBasis": "chart",
          "thesis": "Chart-only: up 17 pts more than the Nifty 50 over 3 months, with a rising 50-day average (ranked #3 by the momentum score).",
          "reasons": [
            "Trend: closed at ₹179.10 on 2026-12-11, above a rising 50-day average (₹147.10).",
            "Relative strength: +17.5 pts vs the Nifty 50 over 3 months and +16.3 pts over 1 month.",
            "Position: 2.4 ATR above its 20-day average (₹165.33), stretched, so the score is penalised."
          ],
          "data": [
            [
              "Close (12/11)",
              "₹179.10"
            ],
            [
              "3-month vs index",
              "+17.5 pts"
            ],
            [
              "1-month vs index",
              "+16.3 pts"
            ],
            [
              "vs 20-day avg",
              "+2.4 ATR"
            ]
          ],
          "watch": "Chart-only: no news reason to move today, the lowest-conviction kind of pick, so size it small. Skip if it opens outside the buy zone.",
          "sources": [
            [
              "Yahoo Finance – Bank of India (BANKINDIA.NS) quote",
              "https://finance.yahoo.com/quote/BANKINDIA.NS/"
            ]
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 179.1,
            "date": "2026-12-11",
            "researchPrice": 179.1,
            "researchDate": "2026-12-11",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹257 cr (min ₹100 cr), price ₹179.1"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹165.33"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +16.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+44.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.4 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.17% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.66 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.17,
            "sma20": 165.33,
            "sma50": 147.1,
            "sma200": 145.86,
            "rs1m": 16.28,
            "rs3m": 17.47,
            "fromHigh52": -2.66,
            "fromLow52": 44.86,
            "avgValue20": 2572755913,
            "extAtr": 2.43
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
      "id": "2026-12-14-weekly",
      "horizon": "weekly",
      "date": "2026-12-14",
      "horizonDays": 7,
      "expires": "2026-12-21",
      "criteriaVersion": "2026-09-30",
      "context": {
        "US": {
          "benchmark": "^GSPC",
          "benchmarkName": "S&P 500",
          "benchmarkRef": 7066.17,
          "summary": "Risk-off: the S&P 500 closed at 7,066.17 on 2026-12-11, below its 50-day (7,510) and 200-day (7,374) averages after a 2.9% drop on 10 Dec. No picks this week: no stock that passes every weekly check had a dated catalyst we could confirm from a reputable source within the last 7 days (the analyst upgrades found were for stocks outside the screen, failing a hard check, or not confirmable as this week's news), and the list is never padded. Accenture, General Mills, Micron and Nike report on 17 Dec."
        },
        "IN": {
          "benchmark": "^NSEI",
          "benchmarkName": "Nifty 50",
          "benchmarkRef": 25921.8,
          "summary": "Risk-on: the Nifty 50 closed at 25,921.80 on 2026-12-11, above its rising 50-day (24,188) and 200-day (24,008) averages. No picks this week: no stock that passes every weekly check had a fresh, dated catalyst confirmed by a reputable source, and the list is never padded."
        }
      },
      "picks": [],
      "marketSources": [
        [
          "Yahoo Finance – S&P 500 (^GSPC) quote",
          "https://finance.yahoo.com/quote/%5EGSPC/"
        ],
        [
          "Yahoo Finance – Nifty 50 (^NSEI) quote",
          "https://finance.yahoo.com/quote/%5ENSEI/"
        ]
      ]
    },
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
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 707.59,
            "date": "2026-12-10",
            "researchPrice": 707.59,
            "researchDate": "2026-12-10",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $350M (min $50M), price $707.59"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $706.3"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +7.9 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+41.4% above 52-week low"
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
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.71,
            "sma20": 706.3,
            "sma50": 630.68,
            "sma200": 578.41,
            "rs1m": 7.88,
            "rs3m": 48.17,
            "fromHigh52": -3.62,
            "fromLow52": 41.35,
            "avgValue20": 349794701,
            "extAtr": 0.07
          }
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
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 373.58,
            "date": "2026-12-10",
            "researchPrice": 373.58,
            "researchDate": "2026-12-10",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $379M (min $50M), price $373.58"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $367.47"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+64.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.6 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 2.98% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.50 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 2.98,
            "sma20": 367.47,
            "sma50": 338.34,
            "sma200": 304.83,
            "rs1m": 8.71,
            "rs3m": 40.9,
            "fromHigh52": -4.55,
            "fromLow52": 64.46,
            "avgValue20": 379434678,
            "extAtr": 0.55
          }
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
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 418.65,
            "date": "2026-12-10",
            "researchPrice": 418.65,
            "researchDate": "2026-12-10",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value $239M (min $50M), price $418.65"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg $417.24"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +5.6 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+54.6% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.1 ATR from 20-day avg (max +3.0)"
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
            "sma20": 417.24,
            "sma50": 390.98,
            "sma200": 343.34,
            "rs1m": 5.6,
            "rs3m": 32.32,
            "fromHigh52": -10.92,
            "fromLow52": 54.65,
            "avgValue20": 239005542,
            "extAtr": 0.11
          }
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
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 151.18,
            "date": "2026-12-10",
            "researchPrice": 151.18,
            "researchDate": "2026-12-10",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹559 cr (min ₹100 cr), price ₹151.18"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹149.11"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +11.7 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+53.5% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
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
            "sma20": 149.11,
            "sma50": 131.38,
            "sma200": 116.76,
            "rs1m": 11.69,
            "rs3m": 22.62,
            "fromHigh52": -3.39,
            "fromLow52": 53.48,
            "avgValue20": 5586596290,
            "extAtr": 0.48
          }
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
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 178.45,
            "date": "2026-12-10",
            "researchPrice": 178.45,
            "researchDate": "2026-12-10",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹254 cr (min ₹100 cr), price ₹178.45"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹163.94"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +20.4 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+44.3% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+2.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.25% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.65 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.25,
            "sma20": 163.94,
            "sma50": 146.12,
            "sma200": 145.82,
            "rs1m": 20.38,
            "rs3m": 17.49,
            "fromHigh52": -3.02,
            "fromLow52": 44.33,
            "avgValue20": 2544975731,
            "extAtr": 2.5
          }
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
          ],
          "verified": {
            "source": "Yahoo Finance daily close",
            "close": 264.75,
            "date": "2026-12-10",
            "researchPrice": 264.75,
            "researchDate": "2026-12-10",
            "diffPct": 0.0,
            "status": "ok"
          },
          "checks": [
            {
              "name": "Liquidity",
              "pass": true,
              "detail": "20-day avg traded value ₹797 cr (min ₹100 cr), price ₹264.75"
            },
            {
              "name": "Trend",
              "pass": true,
              "detail": "close above 20-day avg ₹260.12"
            },
            {
              "name": "Relative strength",
              "pass": true,
              "detail": "1-month return vs index +8.3 pts (min +0.0)"
            },
            {
              "name": "Not a falling knife",
              "pass": true,
              "detail": "+110.9% above 52-week low"
            },
            {
              "name": "Not overextended",
              "pass": true,
              "detail": "+0.5 ATR from 20-day avg (max +3.0)"
            },
            {
              "name": "Volatility fits horizon",
              "pass": true,
              "detail": "ATR 3.91% of price (max 4.0% for daily)"
            },
            {
              "name": "Reward vs risk",
              "pass": true,
              "detail": "R:R 1.67 (min 1.5)"
            }
          ],
          "metricsAtPick": {
            "atrPct": 3.91,
            "sma20": 260.12,
            "sma50": 240.48,
            "sma200": 196.24,
            "rs1m": 8.33,
            "rs3m": 17.73,
            "fromHigh52": -4.92,
            "fromLow52": 110.86,
            "avgValue20": 7971618873,
            "extAtr": 0.45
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
    }
  ]
};
