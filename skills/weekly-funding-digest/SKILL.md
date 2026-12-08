---
name: weekly-funding-digest
description: Writes a weekly funding digest for a country, region or sector from FundingData — every round of the week with amount, stage, lead investors and source link, plus acquisitions, IPOs and VC fund closes for the same geography — with duplicate reports merged, announcements of intent marked and totals computed from the rows. Use when someone asks what got funded this week or last week in a market or sector, for a funding roundup, newsletter draft or Monday briefing.
license: MIT
compatibility: Needs the FundingData MCP server (https://fundingdata.com/mcp) or a FUNDINGDATA_API_KEY for the REST API.
metadata:
  publisher: Fores Media Limited
  data: https://fundingdata.com
---

# Weekly funding digest

One week of rounds and capital events for one scope, each line linked to its source.

Read `references/fundingdata.md` for tool names, REST equivalents, plan limits and field meanings.

## Inputs

- **Scope:** a country (ISO2, e.g. `IN`, `GB` not `UK`), a region (`Europe`, `Asia`, `Americas`, `Africa`, `MENA`, `Oceania`), a sector label, or a country/region plus a sector. Check labels with `/v1/facets` (not metered) when unsure.
- **Week:** default the 7 days ending yesterday (UTC); use a calendar week (Monday–Sunday) when the user asks for one. Rows keep arriving for a few days after a round is announced, so a digest run the next morning can miss late reports; say when it was run.
- Optional: minimum amount, maximum number of rounds listed in full.

## Steps

1. **Rounds.** `rounds_search` with the scope (`geo`, `sector`), `dateFrom`/`dateTo`, `sort: amount_desc`, `limit: 25`, `fields` = `date,sector,stage,stageEstimate,instrument,amountUSD,leadInvestors,investors,citation`. Page with `offset: nextOffset` until `nextOffset` is null. Stop at 200 rows and say so if there are more.
   REST: `GET /v1/rounds?geo=IN&dateFrom=…&dateTo=…&sort=amount_desc&limit=25&fields=…`.
   Instrument: leave `instrument` unset. The default `venture` (startup equity) leaves out debt, grants, secondaries and rounds of public companies, corporates and funds, and the counts and totals change with it. State the instrument in the digest's first line. If the user asks for all capital raised, use `instrument: all`, show each row's `instrument`, and total equity and debt separately.

2. **Capital events.** `events_search` once each for `type` = `acquisition`, `ipo`, `fund_close` (and `grant` if asked), with the same `geo` and dates, `limit: 25`. Events have no sector filter: for a sector-only digest, either skip events or list only those whose company also appears in the rounds, and say which.

3. **Merge duplicate reports.** Several outlets can produce separate rows for one deal.
   - Rounds: same company (ignoring case, punctuation and text in brackets, or one name contained in the other), same amount, within 7 days → one round; keep the row with more detail and list both ids.
   - Acquisitions: same acquirer and target (or target names sharing their distinctive word), same price, within 7 days → one deal. When one row covers part of another (one target out of two), show it under the larger deal.
   - IPOs: rows for one company at different stages (`planned`, `filed`, `priced`, `listed`) → one line at the latest stage; when sources give different valuations, list each with its source.

4. **Mark announcements of intent.** When a row's `citation.title` says "to raise", "to invest", "plans to", "in talks", "eyes" or similar, keep the row and mark it "announced" with the title wording. Report the disclosed total with and without these rows.

5. **Compute from the merged rows:** number of rounds; number and sum of disclosed amounts; number undisclosed; stage mix (stated vs not stated, the latter split by `stageEstimate`; see `stageEstimated`); sectors by count and by disclosed amount; investors that appear in two or more rounds (led / joined).

6. **Write the digest** (format below).

## Output format

```markdown
## <Scope> funding, <first date> – <last date>

<n> rounds (instrument: venture, startup equity), <k> with disclosed amounts totalling $<x>M (of which $<y>M announced, not closed); <u> undisclosed.
Stages: … · Sectors: … · Investors in 2+ rounds: …

### Largest rounds
| Company | Sector | Stage | Amount | Lead(s) | Source |

### Other rounds
- <Company> (<sector>, <stage>): $<x>M, led by <lead> — [<publisher>](<url>)

### Acquisitions and IPOs
### Fund closes
| Firm | Fund | Close | Size | Focus | Source |

Notes: merged duplicates, announcements, rows whose title and record differ.

Data as of <as_of>, run <date>. Source: FundingData (https://fundingdata.com).
```

Stage: as recorded; when `stage` is null, "not stated (estimate: X)" from `stageEstimate`, or "not stated" when there is no estimate. Lead: names from `leadInvestors`; `[]` → "no lead named in source"; `null` → "lead not extracted" plus the `investors[]` names if any. Native currency in brackets for events reported in a local currency (INR in crore for India).

## Rules

- Every line has a source link from the row's `citation.url`.
- Totals are sums of the merged rows' `amountUSD`; do not add estimates for undisclosed rounds.
- Do not write commentary on the market, trends or "hot sectors". The digest is the list and the counts.
- **Publishing.** Data from the API is licensed to the key holder. If the digest will be published or sent outside the user's organisation (newsletter, website, social post), tell the user that redistribution needs a FundingData data licence: https://fundingdata.com/pricing#licences.

## Records used

Every round row and every event row returned. The example (one country, one week) used 51 records. A whole region returns more: read `total` on the first page before paging, and on a Free key (1,000 records a month) keep a weekly digest to a scope whose `total` fits about 200 records a week.

## Example

`examples/2026-12-08-india-7-days.md`: India, 2026-12-01 to 2026-12-07.
