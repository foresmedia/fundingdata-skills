---
name: fund-filings-watch
description: Lists new SEC Form D filings by venture capital funds from FundingData (event type fund_filing) — fund name as filed, total offering amount, amount sold so far, first sale date, location and the SEC filing link — groups feeder, access and parallel vehicles with their main fund, and matches each fund's manager to investors on record. Use when someone asks which VC funds filed with the SEC this week, wants to watch for new funds being raised, or tracks a manager's next fund.
license: MIT
compatibility: Needs the FundingData MCP server (https://fundingdata.com/mcp) or a FUNDINGDATA_API_KEY for the REST API.
metadata:
  publisher: Fores Media Limited
  data: https://fundingdata.com
---

# VC fund filings watch

A Form D is the notice an issuer files with the SEC when it sells securities under a Regulation D exemption; a venture fund files one when it starts selling interests in the fund. It states the **total offering amount** and the **amount sold so far**. It is a filing, not a close: the offering amount is what the fund may sell, not money raised.

FundingData stores these as events of type `fund_filing`. Press-reported fund closes are a separate type, `fund_close`. These are events, not rounds: `events_search` has no `instrument` setting, and none applies here.

Read `references/fundingdata.md` for tool names, REST equivalents, plan limits and field meanings.

## Steps

1. **Window.** Default: the 7 days ending yesterday (UTC). `dateFrom` / `dateTo` select by the event `date`, which is the date of first sale; a fund can file days after its first sale. For a standing watch, read 14 days back and drop the accession numbers already reported, or use REST `filedFrom` / `filedTo`, which select by filing day.

2. **Fetch filings.** `events_search` with `type: fund_filing`, `dateFrom`, `dateTo`, `limit: 25`; page with `offset` until a page returns fewer rows than the limit.
   REST: `GET /v1/events?type=fund_filing&dateFrom=…&dateTo=…&limit=25` (REST also takes `filedFrom` / `filedTo` for the SEC filing date).
   Do not filter by `geo` unless the user asks: a foreign issuer can carry `geo: null` with its country in `issuer_country`.

3. **Read each row:**

   | Field | Meaning |
   |---|---|
   | `firm` / `name` | the fund as named on the Form D |
   | `fundSizeUSD` | total offering amount on the filing (not money raised) |
   | `amountSoldUSD` | amount sold so far as filed; often `null` |
   | `date`, `firstSaleDate`, `filedDate` | `date` is the date of first sale (same as `firstSaleDate`); `filedDate` is the day filed with the SEC |
   | `amendments[]`, `lastAmendedAt` | amended filings (url, accession, offering, sold); the row carries the latest figures |
   | `issuerCity`, `issuerState`, `issuer_country` | issuer address as filed (`issuerState` can be a non-US code, e.g. `K7`) |
   | `fundType`, `industry` | `Venture Capital Fund`, `Pooled Investment Fund` |
   | `yearOfInc` | year the issuer was formed |
   | `cik`, `accession` | SEC identifiers; one `cik` with a new `accession` is a new or amended filing |
   | `persons` | related persons named on the filing (individuals and entities) |
   | `citation.url` | the filing index page on sec.gov |

4. **Group vehicles.** Classify by name: `Feeder`, `Access`, `Parallel`, `Co-Invest`, `Sidecar`, `SPV`, `Series of`, `AIV`, `Blocker` → vehicle of another fund; `QP` or a trailing `A`/`B` → share class of a fund. Put a vehicle under its main fund when both filed in the window; otherwise list it on its own, labelled.

5. **Match managers.** For each fund, take the stem: the name without fund words (Fund, L.P., LP, LLC, roman or arabic fund numbers, Growth, Access, Feeder, Investments). Call `resolve` (kind `investor`; over MCP it counts its candidates as records, REST `/v1/resolve` counts none) with the full stem. When it finds nothing, or the fund name is an acronym, call it with the entities among `persons` (a GP or management company, e.g. "Tribeca Venture Partners, LLC" on a "TVP" fund), without their legal suffix. Keep a candidate only when its whole name, without a legal suffix (LLC, L.P., Inc., Ltd, GmbH), appears as whole words at the start of the fund name or of that entity's name. A shared first word is not a match: "Wing Innovative Medicines Fund I" does not match "Wing Venture Capital". Never query or match on the first word alone. Report the kept candidates with their deal counts as **name matches**, saying which query found them: a match is not a confirmed link. For a confirmed match the user cares about, `investor` gives that manager's recent deals.

6. **Write the watch** (format below). Sort by offering amount, largest first.

## Output format

```markdown
## VC fund Form D filings, <first date> – <last date>

<n> filings: <m> funds, <v> feeder / access / parallel vehicles. Offering amounts total $<x>M (offering, not raised); <s> state an amount sold.

| Filed | Fund (as filed) | Vehicle | Offering | Sold so far | First sale | Location | Investor name matches | Filing |
|---|---|---|---|---|---|---|---|---|

Notes: amendments, foreign issuers, funds with no name match.

Data as of <as_of>. Source: FundingData (https://fundingdata.com), from SEC EDGAR Form D filings.
```

## Rules

- Never call a filing a close, a raise or a fund size. Write "offering" and "sold so far".
- Do not guess a fund's strategy, stage or sector from its name.
- `persons` lists individuals and entities: give the count by default; name individuals only when the user asks. Entity names (GP, management company) may appear in the name-match column.
- Keep press fund closes (`fund_close`) out of this list. If the user wants both, show them as two separate tables.

## Records used

One record per filing returned. Each `resolve` over MCP counts its candidates (1 to 6 in the example); REST `/v1/resolve` counts none. The example: 16 filing rows and 20 lookups, about 95 records over MCP, 16 with REST `/v1/resolve`.

## Example

`examples/2026-12-08-form-d-funds.md`: 16 filings with a first sale from 2026-12-01 to 2026-12-07, fetched with `type: fund_filing`.
