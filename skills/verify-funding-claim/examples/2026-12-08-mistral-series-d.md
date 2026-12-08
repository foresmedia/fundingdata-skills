NOTICE: this file contains FundingData records and third-party headlines: © Fores Media Limited, used under https://fundingdata.com/terms; not covered by the MIT licence.

# Example: a claim about Mistral AI's Series D

Dated snapshot: run on 2026-12-08 against the live FundingData MCP server (`https://fundingdata.com/mcp`). Every figure below is copied from the tool answers. Records change as sources are added and corrected, so a later run can return different figures.

**Request:** "Is this right? 'Mistral AI raised €3bn in a Series D led by Samsung at a €21bn valuation in September 2026, with Nvidia taking part. It is the largest AI round in Europe this year.'"

## Calls

| # | Tool | Arguments | Result |
|---|---|---|---|
| 1 | `company` | `name: Mistral AI`, `fields: date,stage,amountUSD,amountNative,currency,valuationUSD,leadInvestors,citation` | 8 rounds, 2023-06-14 to 2026-11-19 |
| 2 | `round` | `id: i106798` | the 2026-09-08 Series D with evidence |
| 3 | `rounds_search` | `sector: AI, geo: Europe, dateFrom: 2026-01-01, dateTo: 2026-12-08, sort: amount_desc, limit: 5` | top 5 of 518 rows |

Records, counted with the meter's rule: 64 (`company` 44: 8 rounds and 36 investor names; `round` 15: the investors listed on it; `rounds_search` 5). ("Mistral AI" is the recorded name, so `resolve` was not needed.)

---

## Claim check: "Mistral AI raised €3bn in a Series D led by Samsung at a €21bn valuation in September 2026, with Nvidia taking part. It is the largest AI round in Europe this year."

Round: Mistral AI (FR), 2026-09-08 Series D, record i106798 (https://fundingdata.com/r/i106798), 50 sources.

| Part | Claim | Record | Verdict |
|---|---|---|---|
| Company | Mistral AI | Mistral AI, Paris, FR | Matches |
| Amount | €3bn | €3,000.0M ($3,484.2M at the record's rate 1.1614) | Matches |
| Stage | Series D | Series D | Matches |
| Date | September 2026 | 2026-09-08 | Matches |
| Valuation | €21bn | $24,389.4M, which is €21.0B at the record's rate 1.1614 | Matches |
| Lead | Samsung | Samsung Electronics, EQT, PSG Equity | Partly: co-led with EQT and PSG Equity |
| Participant | Nvidia | Nvidia is among 15 investors | Matches |
| "Largest AI round in Europe this year" | largest | third-largest AI row in Europe in 2026 by amount; see below | Differs |

**Sources the record was read from:** [Sifted](https://sifted.eu/articles/mistral-series-d-samsung-nvidia-asml/) ("Exclusive: Samsung, Nvidia, ASML and Scaleup Fund back Mistral in €3bn fundraise", role `extracted_from`). Corroborated by [CNBC](https://www.cnbc.com/2026/09/08/mistral-ai-funding-valuation-samsung.html), Financial Times, [The New York Times](https://www.nytimes.com/2026/09/08/business/mistral-ai-fund-raising.html), [Crunchbase News](https://news.crunchbase.com/venture/europe-record-setting-mistral-ai-raise/), [Tech.eu](https://tech.eu/2026/09/08/mistral-secures-eur3b-series-d-to-push-sovereign-ai-into-its-next-phase/), [Trending Topics](https://www.trendingtopics.eu/mistral-raises-e3-billion-at-a-e21-billion-valuation-to-become-worlds-biggest-neocloud/), [The Next Web](https://thenextweb.com/news/mistral-3bn-series-d-samsung-21bn-valuation) and others (50 in all).

**Later checks and corrections:** the valuation was corrected on 2026-09-10 by a valuation check against [Silicon Republic](https://www.siliconrepublic.com/start-ups/mistral-valued-at-e21bn-after-e3bn-series-d-funding-round-ai-france). Five sources were removed and the HQ city and company id corrected on 2026-11-01.

**All investors on the record:** DST Global Partners, PSG Equity, Phoenix Court's Solar fund, Headline Ventures, Index Ventures, Eurazeo, Carmignac, Nvidia, Belfius, EQT, Samsung Electronics, Grand Duchy of Luxembourg, Salesforce Ventures, ASML, Andreessen Horowitz.

**Other rows that bear on the claim:**

- The record holds a second Series D row for Mistral AI: 2026-11-19, €100.0M ($109.9M), "Deutsche Telekom Invests 100 Million Euros in Mistral" ([Trending Topics](https://www.trendingtopics.eu/deutsche-telekom-tcapital-mistral-100-million/)). If it is part of the same round, the Series D total on the record is €3,100.0M.
- AI rows in Europe dated 2026, largest first:

  | Date | Company | HQ | Stage | Amount | Source |
  |---|---|---|---|---|---|
  | 2026-03-17 | Nebius Group | NL | not stated (Growth by size) | $3,750.0M | [SiliconANGLE](https://siliconangle.com/2026/03/11/nvidia-invests-2b-ai-cloud-operator-nebius/): "Nvidia invests $2B in AI cloud operator Nebius" |
  | 2026-10-22 | Nebius Group | NL | not stated (Growth by size) | $3,500.0M | [Tech Startups](https://techstartups.com/2026/10/22/nvidia-backed-nebius-secures-3-5-billion-in-citi-financing-to-expand-ai-data-centers-and-gpu-capacity/): "Nebius secures $3.5 billion in Citi financing" |
  | 2026-09-08 | Mistral AI | FR | Series D | $3,484.2M | Sifted |
  | 2026-03-09 | Nscale | GB | Series C | $2,000.0M | [SiliconANGLE](https://siliconangle.com/2026/03/09/ai-cloud-startup-nscale-raises-2b-funding-14-6b-valuation/) |
  | 2026-03-12 | Nebius | NL | not stated (Growth by size) | $2,000.0M | [Tech Startups](https://techstartups.com/2026/03/12/nvidia-invests-2b-in-ai-cloud-startup-nebius-as-ai-data-center-race-intensifies/) |

  The two larger rows are both Nebius Group. The first row's source title states $2B, not $3,750.0M; the second row's source title describes financing from Citi. Whether either counts as an "AI round" depends on the claim's definition. Among rows with a named series stage, Mistral AI's is the largest.
- "Nebius" and "Nebius Group" are two recorded names, and the 2026-03-12 and 2026-03-17 rows cite the same $2B Nvidia investment: possible duplicate rows.

Data as of 2026-12-08T08:36:13Z. Source: FundingData (https://fundingdata.com).
