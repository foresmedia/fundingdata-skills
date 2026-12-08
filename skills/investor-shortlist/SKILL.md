---
name: investor-shortlist
description: Builds a shortlist of investors for a fundraise from FundingData round records. Given a stage, a sector and a country or region, it finds the rounds of that kind in the last 12 months, counts which investors led them, adds each candidate's overall deal mix, and links every round it counts to its source. Use when someone asks who leads Seed / Series A / … rounds in a sector and market, which VCs to approach for a raise, or which funds are active at a stage.
license: MIT
compatibility: Needs the FundingData MCP server (https://fundingdata.com/mcp) or a FUNDINGDATA_API_KEY for the REST API.
metadata:
  publisher: Fores Media Limited
  data: https://fundingdata.com
---

# Investor shortlist for a raise

Answers "who has led rounds like ours recently?" with counts taken from recorded rounds, each linked to its source. The shortlist is a list of investors that led matching rounds, ordered by how many they led. It is not a judgement of fit; say so in the output.

Read `references/fundingdata.md` for tool names, REST equivalents, plan limits and field meanings.

## Inputs

- **Stage**: one of Pre-Seed, Seed, Series A … Series F, Growth.
- **Sector**: one label from the `sector` enum of `rounds_search` (for example "Artificial Intelligence" is `AI`, "Cybersecurity" is `Security`). If the user's sector is not a label, pick the closest label and say which.
- **Market**: an HQ country as ISO-3166 alpha-2 (`GB`, not `UK`) or a region (Africa, Americas, Asia, Europe, MENA, Oceania).
- Optional: round size (use `minAmountUSD`), a time window (default and maximum on Free: the last 12 months), how many investors to return (default 10), whether to include angels (default no).

Ask only if stage, sector and market cannot be inferred.

## Steps

1. **Collect matching rounds.**
   `rounds_search` with `sector`, `stage`, `geo`, `dateFrom` = today minus 12 months, `dateTo` = today, `fields` = `date,geo,stage,amountUSD,leadInvestors,investors,citation`, `limit` = 25 (the Free maximum; larger plans may use more). Page with `offset` = `nextOffset` until `nextOffset` is null or 200 rows are read. Record `total`.
   REST: `GET /v1/rounds?sector=…&stage=…&geo=…&dateFrom=…&dateTo=…&fields=…&limit=25` and follow `nextCursor`.
   - **Stage as stated.** Do not set `includeEstimated`: the tally counts only rounds whose source states the stage. A lead's track record at a stage rests on rounds reported at that stage, not on a size bucket. If the user asks to include estimated stages, set `includeEstimated: true`, mark those rows "stage not stated (estimate: X)" and say so in the output.
   - **Instrument.** Leave `instrument` unset: the default `venture` (startup equity rounds) is the set a fundraise is compared with. State it in the output.

2. **Count the rows left out.** One more `rounds_search` with the same filters plus `includeEstimated: true`, `fields` = `date`, `limit` = 1 (one record); repeat it if step 3 widens the search. Its `total` minus the step-1 `total` is the number of rounds with no stated stage whose amount falls in the stage's size bucket. Report that number, and offer to include them.
   REST without spending records: `GET /v1/stats` with the same filters, once with and once without `includeEstimated=true`; compare the round counts.

3. **Widen once if the evidence is thin.** If fewer than 10 rounds name a lead, widen one step and say which step you took: a country → its region (keep the country rows marked), or a 6-month window → 12 months. Do not widen the stage silently; offer the adjacent stage as a separate list instead.

4. **Tally.** For each investor name:
   - `led`: rounds where the name is in `leadInvestors`;
   - `joined`: rounds where the name is in `investors` but not a lead;
   - the most recent date, and the round ids with company, date, amount and `citation.url`.
   Count separately the rounds with `leadInvestors: []` (source names no lead) and `leadInvestors: null` (leads not extracted). Do not merge two spellings unless `resolve` (kind `investor`) returns the same recorded name for both.

5. **Profile the top candidates.** For the top 5–10 by `led` (ties: `joined`, then most recent), call `investor` with `limit: 1` to keep the record count low. Read `kind` (drop `person` unless angels were asked for), `dealCount`, `stages`, `sectors`, `geos`, `lastDate`. On a 404, call `resolve` with `kind: investor` and retry with the recorded name.
   REST: `GET /v1/investor?name=…&limit=1`.

6. **Write the shortlist** (format below). Every round mentioned links its `citation.url`. State the window, the filters, the stage and instrument choices, rows read vs `total`, how many rounds were left out for having no stated stage, and how many rows had no named lead.

## Output format

```markdown
## Investors that led <stage> <sector> rounds in <market>, <from> to <to>

Based on N rounds recorded by FundingData (read N of TOTAL): stage as stated by the source, instrument venture (startup equity). M name a lead; K say no lead; J have no lead extracted. E more rounds state no stage and have an amount in the <stage> size bucket; they are left out.

| # | Investor | Led | Joined | Rounds led (company, date, amount) | All-time deals · <stage> · <sector> | Last deal |
|---|---|---|---|---|---|---|
| 1 | … | 3 | 1 | [Company](source-url) 2026-07-09 $13.0M; … | 804 · 135 · 87 | 2026-12-07 |

Other leads in <country> (1 round each): …

Notes: what was widened, which names were merged, angels excluded, any row that looks wrong.

Data as of <as_of>. Source: FundingData (https://fundingdata.com).
```

Amounts: `amountUSD` rounded to one decimal in millions; "undisclosed" when null.

## Rules

- Counts come only from the rows read. Never add investors from memory.
- A lead count of 1 across many investors is a finding: say the market is fragmented rather than ranking noise.
- Do not describe an investor's thesis, cheque size or reputation unless a cited record states it.

## Records used

About (rows read) + 1 (the left-out count) + 1 per investor profiled with `limit: 1`; a `resolve` (kind `investor`) over MCP adds its candidates. A 12-month Europe-wide query for one stage and sector is typically 50–150 rows. On Free (1,000 records a month, 25 rows a call) keep to one market and one stage per run.

## Example

`examples/2026-12-08-seed-ai-germany.md`: Seed, AI, Germany, widened to Europe. 10 calls, about 131 records.
