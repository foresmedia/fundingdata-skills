# FundingData: access, limits and fields

Shared reference for the skills in this repository. Source of truth: https://fundingdata.com/docs, https://fundingdata.com/docs/mcp and https://fundingdata.com/openapi.json (API 1.10.1 when this file was written, 2026-12-08). If this file and the live docs disagree, the live docs win.

## Two ways to call it

**1. MCP tools (preferred when connected).** Remote MCP server `https://fundingdata.com/mcp` (Streamable HTTP). It signs in with OAuth from the client, or takes an API key as `Authorization: Bearer fdk_…`. Tool names:

| Tool | What it returns |
|---|---|
| `resolve` | Free-text name or website domain → the exact company / investor names the other tools accept. Call it first for any name a person typed. |
| `rounds_search` | Funding rounds, newest first. Filters: `sector`, `stage`, `includeEstimated`, `geo`, `period`, `dateFrom`, `dateTo`, `investor`, `minAmountUSD`, `instrument`, `founderOrigin`, `market`, `investorCountry`, `q`, `sort`, `fields`, `limit`, `offset`. |
| `round` | One round by id with `evidence[]` (the source each field was read from, other sources, field checks) and `corrections[]`. |
| `company` | One company's funding history by `name`, `domain` or `id`: rounds, investors, `timeline[]` (rounds, acquisition, IPO), `keyPeople[]` with cited evidence. |
| `investor` | One investor: deal count, capital in joined rounds, sector / geo / stage mix, a page of portfolio rows. |
| `investors_search` | Investing firms ranked by capital deployed, deal count or latest deal. |
| `events_search` | Capital events other than rounds: `acquisition`, `ipo`, `fund_close` (press-reported fund closes), `grant`; `fund_filing` (SEC Form D filings of venture funds; see the fund-filings-watch skill). |
| `unreported_filings` | SEC Form D placements that no recorded round matches. Paid plans. Free returns a fixed preview of up to 5 filings and ignores `days`, `min` and `q`; `planLimit.info` says so. |
| `fund_marks` | Mutual funds' SEC N-PORT marks on a private company. Paid plans; not in the Free tool list. |
| `report_correction` | Report a wrong field with an evidence URL. Stored for review; nothing changes until a reviewer applies it. |

Client setup for Claude Code, Claude Desktop, Cursor and VS Code: https://fundingdata.com/docs/mcp

**2. REST API (when no MCP server is connected).** Send the key in a header; never put it in a URL.

```bash
curl -s -H "X-Api-Key: $FUNDINGDATA_API_KEY" \
  "https://fundingdata.com/v1/rounds?sector=AI&stage=Seed&geo=Europe&dateFrom=2026-06-01&limit=25&fields=company,date,stage,amountUSD,leadInvestors,citation"
```

| MCP tool | REST route |
|---|---|
| `resolve` | `GET /v1/resolve?name=…&kind=company\|investor` or `?domain=…` (not metered) |
| `rounds_search` | `GET /v1/rounds?…` (same parameter names; REST pages with `cursor` = `nextCursor`, or `offset`) |
| `round` | `GET /v1/rounds/{id}` |
| `company` | `GET /v1/company?name=…` or `?domain=…`; `GET /v1/companies/{companyId}` |
| `investor` | `GET /v1/investor?name=…&limit=…` |
| `investors_search` | `GET /v1/investors?q=…&sort=deployed\|deals\|recent&persons=exclude` |
| `events_search` | `GET /v1/events?type=…&geo=…&dateFrom=…&dateTo=…` (Form D rows also take `filedFrom` / `filedTo`) |
| `unreported_filings` | `GET /v1/filings/unreported?days=…&min=…` |
| `fund_marks` | `GET /v1/fund-marks?name=…` |
| `report_correction` | `POST /v1/corrections` with JSON `{recordId, recordKind, field, proposedValue, evidenceUrl, note}` |
| (REST only) | `GET /v1/stats?…` aggregates for a filter set (not metered); `GET /v1/facets` filter vocabularies (not metered); `GET /v1/usage` plan and record meter (not metered) |

A free key: https://fundingdata.com/console#/keys. Read the key from the `FUNDINGDATA_API_KEY` environment variable. Do not print it, write it to a file, or paste it into chat.

## Plan limits that change how a skill runs

| | Free | Pro | API |
|---|---|---|---|
| Records a month (API + MCP) | 1,000 | 5,000 | 25,000 |
| Rows a call | 25 | 500 | 1,000 |
| Lists and searches | last 12 months | all years | all years |
| One company, round or investor | all years | all years | all years |
| Requests a day (account, all keys) | 100 | 1,000 | 10,000 |
| Paging depth (results one search can reach) | 250 | 1,000 | 10,000 |
| MCP tools | 9 (no `fund_marks`) | 10 | 10 |
| `unreported_filings`, `fund_marks`, `private_placement` events | preview / no / no | yes | yes |

Records returned count against the monthly allowance on MCP and REST alike. An answer counts one record per entry in its lists: search and event rows, the rounds and the investor names of a `company` answer, the investors listed on a `round`, the portfolio rows of an `investor` answer, the candidates of the MCP `resolve` tool. REST `/v1/resolve`, `/v1/stats`, `/v1/facets` and `/v1/usage` are not metered. Metered REST answers carry `X-Quota-Remaining`. When the plan shaped an answer, it carries `planLimit` (`plan`, `historyFrom`, `maxDepth`, `info`). Full price list: https://fundingdata.com/pricing

Telling the plan: `fund_marks` missing from the MCP tool list, `planLimit.plan` on an answer, or `GET /v1/usage` (not metered) reporting plan `free` means a Free account.

Practical consequences:
- Use `fields=` to keep rows short. It does not reduce the record count; `limit` does.
- On Free, keep list windows (`dateFrom`) inside the last 12 months. Older rounds of one company come from `company`, which covers all years.
- Page only as far as the task needs. Say in the output how many rows were read and whether the result set was complete (`total` vs rows read).

## Fields to read correctly

- `amountUSD: null` means undisclosed. Never treat it as zero, never sum it; count undisclosed rounds separately.
- `amountNative` + `currency` is the announced figure; `amountUSD` is converted at `fxRate` on `fxDate`. Quote the native figure when the claim or the source uses it.
- `stage: null` with `stageEstimated: true` means the source names no stage. `stageEstimate`: when the source states no stage, the stage bucket of the disclosed amount (<$6M Seed, <$20M Series A, <$60M Series B, <$150M Series C, else Growth); null when no amount is disclosed. Show it as "stage not stated (estimate: X)", never as the stage.
- A `stage` filter on customer plans (Free included) returns only rows whose source states that stage. `includeEstimated: true` adds the rows with no stated stage whose `stageEstimate` is that stage; `stage: "Undisclosed"` returns only rows with no stated stage. A skill that filters by stage says which it used and how many rows the other choice would add.
- `leadInvestors: []` means the source was read and names no lead. `leadInvestors: null` means leads were not extracted for that row. Neither means "no lead"; say which one applies.
- `investors[]` are names as the cited source spells them; they are not merged across sources.
- `instrument`: `equity`, `debt`, `grant`, `secondary`, `unknown`. `rounds_search` defaults to startup equity (`instrument=venture`); a company query (`q`) or an `investor` filter shows every instrument; `instrument=all` shows every instrument everywhere. Counts and totals change with this setting, so each skill states the instrument it used. A tender offer is `secondary`, not new money into the company.
- `geo` is the HQ ISO-3166 alpha-2 code as recorded; `sector` is one label from `/v1/facets`. Sector is recorded per company and per round, and the two can differ; a company can also sit in a neighbouring sector to the one a person expects (for example a defence company recorded under AI or Robotics). A sector filter alone misses such rows.
- `sourceCount` is the number of distinct publishers recorded for the round. 1 means a single source.
- `citation` is the source the record was read from. In `round`, `evidence[]` with `role: extracted_from` lists which fields came from which source; `corroborates` are other reports of the same round; `verification` are field checks.
- `as_of` on every answer is the time of the latest change to the data.

## Citing

Every figure in a skill's output carries the link it came from: the row's `citation.url` (or the evidence URL for a specific field). Where useful, also link the FundingData record page: `https://fundingdata.com/r/<roundId>` for a round, `https://fundingdata.com/c/<companyId>` for a company. End outputs with the data time (`as_of`) and "Source: FundingData" — the Free plan requires attribution on every use.

## Errors

| Answer | Meaning | What to do |
|---|---|---|
| 401 | No key, or an unknown / revoked key. On MCP, a 401 with `WWW-Authenticate` on the first tool call means the client has not signed in | Ask the user to sign in to the MCP server (in Claude Code: `/mcp`, then Authenticate) or set `FUNDINGDATA_API_KEY` |
| 403 that is not JSON (for example `error code: 1010`) | A script asked for a site page (`/rounds`, `/r/…`), not an API route. The API routes (`/v1/…`, `/mcp`, `/openapi.json`) answer scripts | Use the REST route for the data (table above), not the page |
| 400 with `allowed` / `didYouMean` | A filter value is not in the vocabulary | Use the suggested value; check `/v1/facets` |
| 404 with `didYouMean` | Name not found | Call `resolve` and use the recorded name |
| 403 `plan_required` | A paid tool or type on Free | Say so and continue without it |
| 402 `monthly_quota` | Records for the month used up | Stop and report what was read so far |
| 429 | Burst limit or the account's daily request cap | Wait `Retry-After` seconds, or stop and report |

Full list: https://fundingdata.com/docs/errors
