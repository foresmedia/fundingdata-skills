NOTICE: this file contains FundingData records and third-party headlines: © Fores Media Limited, used under https://fundingdata.com/terms; not covered by the MIT licence.

# Example: Seed round, AI, Germany

Dated snapshot: run on 2026-12-08 against the live FundingData MCP server. Data as of 2026-12-08T08:36:13Z. Every figure below is copied from the tool answers; nothing was added from memory. Records change as sources are added and corrected, so a later run can return different figures.

**Request:** "We're a German AI startup raising a Seed round. Which investors led Seed AI rounds recently?"

## Calls

| # | Tool | Arguments | Rows |
|---|---|---|---|
| 1 | `rounds_search` | `sector: AI, stage: Seed, geo: DE, dateFrom: 2025-12-09, dateTo: 2026-12-08, limit: 25` | 10 of 10 |
| 2–6 | `rounds_search` | same filters with `geo: Europe`, `limit: 25`, `offset` 0 … 100, `fields: date,geo,amountUSD,leadInvestors,investors,citation` | 117 of 117 |
| 7–10 | `investor` | `name`: Index Ventures, Atomico Ventures, Lakestar Capital, Alstin Capital; `limit: 1` | 4 profiles |

Step 2 of the skill applied: Germany alone gave 10 rounds, 6 with a named lead, so the market was widened to Europe and German rounds are marked.

## Output

### Investors that led Seed AI rounds in Europe, 2025-12-09 to 2026-12-08

Based on 117 Seed rounds in the AI sector with a European HQ (read 117 of 117). 63 name a lead; 6 say no lead; 48 have no lead extracted. 80 investors led at least one round; 4 led more than one.

| # | Investor | Led | Joined | Rounds led | All-time deals · Seed · AI · Germany | Last deal on record |
|---|---|---|---|---|---|---|
| 1 | Index Ventures | 3 | 1 | [Marker](https://tech.eu/2026/07/09/ai-writing-startup-co-founded-by-deepmind-creative-lead-raises-13m-seed-investment/) (GB) 2026-07-09 $13.0M; [Inherent](https://techcrunch.com/2026/08/22/inherent-founded-by-deepmind-alumni-says-its-ai-teammate-just-outperformed-anthropic-and-openai-at-replicating-research/) (GB) 2026-05-29 $50.0M; [Mirelo](https://techfundingnews.com/mirelo-raises-41m-seed-index-a16z-ai-sound-videos/) (**DE**) 2025-12-15 $41.0M, co-led with Andreessen Horowitz | 804 · 135 · 87 · 54 | 2026-12-07 |
| 2 | Lakestar Capital | 2 | 2 | [GeneralMind](https://tech.eu/2026/01/20/generalmind-raises-12m-to-build-ai-autopilot-for-operational-workflows/) (**DE**) 2026-01-20 $12.0M, co-led with Leo Capital, Lucid Capital, Heliad, Booom; [Matta](https://techfundingnews.com/this-cambridge-startup-is-building-plug-and-play-ai-inspectors-for-global-factories-with-14m-to-scale/) (GB) 2025-12-10 $14.0M | 163 · 34 · 23 · 56 | 2026-11-23 |
| 3 | Atomico Ventures | 2 | 0 | [Callosum](https://sifted.eu/articles/callosum-raise-atomico-plural-uk-sovereign-ai/) (GB) 2026-08-20 $100.0M; [Plato](https://techfundingnews.com/plato-raises-12m-seed-atomico-ai-distributors/) (**DE**) 2026-02-19 $14.5M | 214 · 25 · 25 · 28 | 2026-12-01 |
| 4 | Alstin Capital | 2 | 0 | [NeuralTrust](https://www.prnewswire.com/news-releases/neuraltrust-raises-20m-to-secure-the-growing-swarm-of-ai-agents-in-the-enterprise-302804168.html) (ES) 2026-06-17 $20.0M; [Agaton](https://arcticstartup.com/agaton-raises-10m-in-seed/) (SE) 2026-02-19 $10.0M, co-led with Inception Fund | 36 · 8 · 3 · 25 (HQ DE) | 2026-10-05 |
| 5 | Air Street Capital | 1 | 2 | [LATO](https://www.therecursive.com/lato-raises-eur4-28m-to-put-ai-agents-inside-private-equity-due-diligence/) (GB) 2026-11-19 $4.7M, co-led with Axiom Partners | not profiled | |

"Joined" = in `investors` but not in `leadInvestors` for these 117 rounds. Lakestar Capital joined Ravical (BE, 2026-10-29) and Agon (GB, 2026-07-29); Index Ventures joined Ineffable Intelligence (GB, 2026-04-27). The deal-mix columns come from the `investor` tool and cover every year and market on record.

**Other leads of German Seed AI rounds (1 round each):**
- Reimann Investors Venture Capital and Smedvig Ventures: [conmeet](https://tech.eu/2026/08/05/conmeet-raises-eur6m-to-power-construction-businesses-with-ai/) 2026-08-05 $6.9M
- UVC Partners and Entourage: [Kausable](https://www.deutsche-startups.de/2026/07/24/kausable-sammelt-12-millionen-ein-bruker-uebernimmt-noscendo/) 2026-07-23 $13.7M
- IBB Ventures: [Joy_](https://www.vc-magazin.de/blog/2025/12/09/joy-sichert-sich-seedfinanzierung/) 2025-12-09, amount undisclosed in the record; IBB Ventures also joined [ARC Intelligence](https://tech.eu/2026/07/07/arc-intelligence-raises-eur4m-to-scale-its-ai-native-finance-platform/) 2026-07-07
- Leo Capital, Lucid Capital, Heliad, Booom: co-leads of GeneralMind (above)
- Andreessen Horowitz: co-lead of Mirelo (above)

4 of the 10 German rounds have no lead extracted (Syn2core, ARC Intelligence, Logicc, Hyground).

**Most frequent participants that led none of these rounds:** Y Combinator joined 5 (OOAK, LATO, Herdr, Corvera, Nexus); Enterprise Ireland joined 3 (WrxFlo, Better Futures, FotoNation).

**Notes**
- The market is fragmented: 76 of the 80 lead investors led one round each in this window.
- Two rounds recorded as Seed are far above the usual size: Ineffable Intelligence $1,100.0M (2026-04-27) and Advanced Machine Intelligence (AMI) $1,030.0M (2026-03-10). They are counted as recorded.
- The lead of Ecodetect is recorded under a person's name and was not profiled. Angels were excluded from the ranking.
- The shortlist counts recorded rounds. It does not assess fit, cheque size or current fund status.

Data as of 2026-12-08T08:36:13Z. Source: FundingData (https://fundingdata.com).

## Records used

127 round rows across calls 1–6 (10 + 117) and 4 investor profiles with one portfolio row each: about 131 records, 10 calls.
