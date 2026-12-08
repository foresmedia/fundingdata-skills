NOTICE: this file contains FundingData records and third-party headlines: © Fores Media Limited, used under https://fundingdata.com/terms; not covered by the MIT licence.

# Example: ElevenLabs funding history

Dated snapshot: run on 2026-12-08 against the live FundingData MCP server (`https://fundingdata.com/mcp`) with a Free-plan API key. Every figure below is copied from the tool answers. Records change as sources are added and corrected, so a later run can return different figures.

**Request:** "Funding history of ElevenLabs for a DD memo."

## Calls

| # | Tool | Arguments | Result | Records |
|---|---|---|---|---|
| 1 | `resolve` | `name: ElevenLabs`, `kind: company` | best: ElevenLabs (exact), 3 other close names | 4 |
| 2 | `company` | `name: ElevenLabs`, `fields: date,stage,stageRaw,stageEstimate,amountUSD,amountNative,currency,valuationUSD,instrument,leadInvestors,investors,sourceCount,citation` | 8 rounds, 34 investors, key people, latest fund marks | 42 |
| 3 | `round` | `id: i000226`, `fields: date,stage,amountUSD,amountNative,currency,valuationUSD,leadInvestors,sourceCount,evidence,corrections` | Series D: headline $500M, record $550.0M; lead corrected | 12 |
| 4 | `round` | `id: i105938`, same `fields` | 2026-10-01 tender: 11 sources, no corrections | 8 |
| 5 | `round` | `id: r063`, same `fields` | Series C: headline in euros, record in US dollars | 4 |
| 6 | `round` | `id: i114008`, same `fields` | 2025-12-13 secondary: one source | 5 |

Records used: 75, read from `GET /v1/usage` (71 for calls 2–6 together, 4 for call 1). The per-call figures are the lists each answer carries: the `company` answer counted its rounds and its investor names (8 + 34), each `round` answer the investors listed on it, `resolve` its 4 candidates. Round checks (step 3 of the skill): the latest two rounds (i000226, i105938), rounds whose source title states a different amount or valuation (i000226, r063, i114008) and the single-source round (i114008).

Not called on Free: `fund_marks` (not in the Free tool list; the latest period comes with `company`) and `unreported_filings` (on Free it returns a fixed preview of other issuers' filings).

---

## ElevenLabs: funding history (as of 2026-12-08)

HQ United Kingdom (GB) · sector AI · founders Mati Staniszewski, Piotr Dąbkowski · website elevenlabs.io ([source](https://techfundingnews.com/report-elevenlabs-in-early-talks-to-raise-at-33b-valuation-as-annualised-revenue-hits-700m/))

Total disclosed: **$1,131.0M** across 8 rounds: equity $831.0M, secondary $300.0M. Two rounds have no disclosed amount (2025-09-23 equity, 2025-12-13 secondary).

| Date | Stage (raw text in brackets when it differs) | Instrument | Amount | Valuation | Lead(s) | Sources | Link |
|---|---|---|---|---|---|---|---|
| 2023-01-25 | Pre-Seed | equity | $2.0M | – | not extracted (investor: Credo Ventures) | 2 | [Tech Funding News](https://techfundingnews.com/as-generative-ai-booms-this-british-startup-secures-2m-to-imitate-human-voices/) |
| 2023-06-20 | Series A | equity | $19.0M | – | Nat Friedman, Daniel Gross, Andreessen Horowitz | 4 | [Webrazzi](https://webrazzi.com/2023/06/20/metinden-ses-ureten-yapay-zeka-girisimi-elevenlabs-19-milyon-dolar-yatirim/) |
| 2024-01-22 | Series B | equity | $80.0M | – | Andreessen Horowitz, Nat Friedman, Daniel Gross | 6 | [Tech.eu](https://tech.eu/2024/01/22/andreessen-horowitz-backed-elevenlabs-raises-80m-series-b-for-voice-ai-development/) |
| 2025-01-30 | Series C | equity | $180.0M | $3.3B | Andreessen Horowitz, ICONIQ Growth | 6 | [Silicon Canals](https://siliconcanals.com/elevenlabs-secures-e173-4m/) |
| 2025-09-23 | Growth ("growth equity") | equity | undisclosed | – | not extracted (investor: Nvidia) | 2 | [Tech.eu](https://tech.eu/2025/09/23/nvidia-to-make-strategic-investment-in-elevenlabs/) |
| 2025-12-13 | not stated | secondary | undisclosed | – | Sequoia Capital, ICONIQ Capital | 1 | [WOWTALE](https://wowtale.net/2025/12/13/251879/) |
| 2026-02-04 | Series D | equity | $550.0M | $11.0B | Sequoia Capital | 13 | [TechCrunch](https://techcrunch.com/2026/02/04/elevenlabs-raises-500m-from-sequioia-at-a-11-billion-valuation/) |
| 2026-10-01 | Growth ("opération de liquidité / offre de rachat de titres") | secondary | $300.0M | $22.0B | none named in source | 11 | [Tech.eu](https://tech.eu/2026/09/30/elelvenlabs-doubles-valuation-to-22bn-with-300m-employee-tender-offer/) |

**Valuation path:** $3.3B (2025-01-30, Series C) → $11.0B (2026-02-04, Series D) → $22.0B (2026-10-01, employee tender offer per the source title).

**Investors and the first round each appears in** (number of rounds in brackets):

- 2023-01-25 Pre-Seed: Credo Ventures (3)
- 2023-06-20 Series A: Andreessen Horowitz (5), Nat Friedman (2), Daniel Gross (2), Concept Ventures, Storytel, TheSoul Publishing
- 2024-01-22 Series B: Sequoia Capital (4), Smash Capital (2), BroadLight Capital, SV Angel
- 2025-01-30 Series C: ICONIQ Growth, New Enterprise Associates
- 2025-09-23: Nvidia
- 2025-12-13 secondary: ICONIQ Capital, World Innovation Lab
- 2026-02-04 Series D: BlackRock, D. E. Shaw, NVentures, Santander, Schroders Capital, Wellington, Eva Longoria, Hwang Dong-hyuk, Jamie Foxx, Matthew McConaughey
- 2026-10-01 tender: BDT & MSD Partners, EQT, GIC, Goldman Sachs, Ontario Teachers' Pension Plan, Sapphire Ventures, T. Rowe Price, Wellington Management

**Founders and key people:**

| Name | Role | Status | Sources | Seen |
|---|---|---|---|---|
| Mati Staniszewski | CEO, co-founder | confirmed | 12 (press) | 2025-12-13 to 2026-11-27 |
| Piotr Dąbkowski | founder | confirmed | 5 (incl. UK Companies House, 2026-12-02) | 2025-12-13 to 2026-12-02 |

**Mutual-fund marks (SEC N-PORT):** the company answer carries the latest period only: one fund, Robinhood Ventures Fund I, holds Series D-1 shares. Earlier periods come from `fund_marks`, which needs a paid plan.

| Period | Class | Funds | Price per share | Total value held | Filing |
|---|---|---|---|---|---|
| 2026-09-30 | Series D-1 | 1 | $107.71 | $39.8M | [SEC](https://www.sec.gov/Archives/edgar/data/2085091/000119312526475951/0001193125-26-475951-index.htm) |

**SEC Form D filings with no matching press report:** not checked. SEC filings without press coverage are part of the paid plans.

**Data notes:**

1. **Series D amount and lead.** The record holds $550.0M dated 2026-02-04. The source it was extracted from ([TechCrunch](https://techcrunch.com/2026/02/04/elevenlabs-raises-500m-from-sequioia-at-a-11-billion-valuation/), 2026-02-04) has the title "ElevenLabs raises $500M from Sequoia at an $11 billion valuation". Two corroborating sources are dated 2026-05-05 and their addresses describe additions to the round: [Tech.eu](https://tech.eu/2026/05/05/elevenlabs-adds-blackrock-nvidia-and-jamie-foxx-to-550m-series-d/) (`…adds-blackrock-nvidia-and-jamie-foxx-to-550m-series-d`) and [SiliconANGLE](https://siliconangle.com/2026/05/05/elevenlabs-adds-high-profile-investors-annualized-revenue-tops-500m/). The record carries the later total with the first date. The valuation was corrected on 2026-06-19 against the Tech.eu article, and the lead (Sequoia Capital) on 2026-12-08 against the TechCrunch article.
2. **Series C currency.** The source title gives €173.4M at a €3.1B valuation; the record holds $180.0M (native currency USD) at $3.3B.
3. **Single-source row.** The 2025-12-13 secondary has one source, a Korean-language article whose title gives a $6.6B valuation; the record holds no valuation, no amount and no stage for it (no stage estimate without an amount).
4. **Name variants, not merged:** ICONIQ Growth / ICONIQ Capital; Wellington / Wellington Management; Nvidia / NVentures.
5. **Secondaries:** $300.0M of the $1,131.0M total is the 2026-10-01 employee tender, paid to existing holders.

**Not covered by this data:** ownership stakes, round terms, revenue, the cap table.

Data as of 2026-12-08T11:00:00Z. Source: FundingData (https://fundingdata.com).
