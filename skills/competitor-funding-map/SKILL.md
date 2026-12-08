---
name: competitor-funding-map
description: Maps the funding of a company and its competitors side by side from FundingData records — total raised, latest round, stage, valuation where reported, lead investors, shared investors — with every figure linked to its source, plus the other companies in the same sector and region that raised in the last 12 months. Use when someone asks how much a company's competitors have raised, who backs them, how a company compares on funding, or for a competitive landscape by funding.
license: MIT
compatibility: Needs the FundingData MCP server (https://fundingdata.com/mcp) or a FUNDINGDATA_API_KEY for the REST API.
metadata:
  publisher: Fores Media Limited
  data: https://fundingdata.com
---

# Competitor funding map

Puts one company's funding next to its competitors', using one `company` lookup per company (all years, on every plan) and one sector search for peers that raised recently.

Read `references/fundingdata.md` for tool names, REST equivalents, plan limits and field meanings.

## Who counts as a competitor

FundingData records funding, not product overlap. The competitor set comes from:
1. companies the user names;
2. companies you propose from your own knowledge, **marked as proposed** so the user can remove them;
3. a peer list from the data: companies in the same `sector` and region that raised in the last 12 months.

Never present the set as complete. Sector is recorded per company and per round, and the two can differ: a defence company can sit under `AI` or `Robotics`, and one of its rounds under yet another label. A sector search therefore misses some competitors. Check each company's `sector`, and say which companies the peer search could not see.

## Steps

1. **Resolve every name.** `resolve` (kind `company`) for the focus company and each competitor. Use `best` when set. When `ambiguous` is true and two candidates are the same company spelled differently (for example upper- and lower-case twins), look up both, report both, and say the record holds two entries. Drop a name that resolves to nothing and say so.
   REST: `GET /v1/resolve?name=…&kind=company` (not metered).

2. **Pull each company.** `company` with `name` and `fields` = `date,stage,stageEstimate,instrument,amountUSD,valuationUSD,leadInvestors,citation`. A company lookup returns every instrument (equity, debt, grant, secondary); keep them all and use `instrument` for the split in step 4. Keep: `geo`, `sector`, `totalRaisedUSD`, `raisedByInstrument`, `roundCount`, `rounds[]`, `investors[]`, `timeline[]` (acquisitions, IPO).
   REST: `GET /v1/company?name=…&fields=…`.

3. **Find data-driven peers.** `rounds_search` with the focus company's `sector`, its region as `geo`, `dateFrom` = today minus 12 months, `sort: amount_desc`, `limit: 25`, `fields` = `date,geo,stage,stageEstimate,instrument,amountUSD,leadInvestors,citation`. Leave `instrument` unset: the default `venture` (startup equity) lists startups that raised equity, not debt facilities or grants; say so under the peer table. List the top rows that are not already in the set as "other companies in <sector>, <region> that raised".

4. **Compute, per company:**
   - total raised (`totalRaisedUSD`), and the split by instrument when debt or secondary is present (a tender offer is `secondary`: money to existing holders, not the company);
   - latest round: date, stage (or "stage not stated (estimate: X)" from `stageEstimate`), `amountUSD`, `valuationUSD` when reported, leads, source link;
   - latest reported valuation and its date;
   - number of rounds and first round date.
   Then list investors that appear in two or more companies' `investors[]` with exactly the same name. Mention near-identical spellings (for example "NATO Innovation Fund" and "NATO Innovation Fund (NIF)") separately as unmerged.

5. **Sanity check.** When a round's `citation.title` states an amount that differs from `amountUSD`, call `round` for that id, read `evidence[]`, and report both figures with their sources. Do not choose between them.

6. **Write the map** (format below).

## Output format

```markdown
## Funding map: <focus company> and competitors (as of <date>)

| Company | HQ | Sector (as recorded) | Total raised | Rounds | Latest round | Latest valuation | Lead(s) of latest round |
|---|---|---|---|---|---|---|---|
| **Focus** | DE | AI | $3,325.5M | 6 | 2026-07-13 Series E $1,800.0M ([CNBC](url)) | $18.0B (2026-07-13) | none named in source |

Investors in more than one of these companies: …
Spelled differently, not merged: …

### Other <sector> companies in <region> that raised in the last 12 months (instrument: venture, startup equity)
| Company | HQ | Date | Stage | Amount | Lead(s) | Source |

Notes: proposed competitors, twin records, instrument splits, figures that differ from a headline.

Data as of <as_of>. Source: FundingData (https://fundingdata.com).
```

Amounts in USD millions with one decimal; valuations in billions with one decimal when ≥ $1B. "Undisclosed" for `amountUSD: null`.

## Rules

- Totals are FundingData's `totalRaisedUSD` (disclosed amounts only). Say "disclosed" next to totals when any round of that company is undisclosed.
- Do not rank companies by "momentum" or quality. Report the figures.
- Keep proposed competitors visibly separate from named ones.

## Records used

Each `company` answer counts its rounds plus its investor names; the peer search counts its rows (up to 25); each `round` check counts the investors listed on that round; `resolve` over MCP counts its candidates (REST `/v1/resolve` counts none). The example below used 225 records in 20 calls on a Free key.

## Example

`examples/2026-12-08-helsing.md`: Helsing with two named and four proposed defence competitors.
