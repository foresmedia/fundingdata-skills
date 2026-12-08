---
name: company-funding-history
description: Builds a cited funding history of one company for due diligence from FundingData — every recorded round with stage, instrument, amount, valuation, lead and other investors, primary capital separated from secondaries and debt, valuation path, investor list, founders and key people, mutual-fund marks (SEC N-PORT) and SEC Form D filings with no matching press report — and flags gaps, single-source rows and figures that differ from their headlines. Use when someone asks for a company's funding history, cap-table background, who invested and when, or a DD funding section.
license: MIT
compatibility: Needs the FundingData MCP server (https://fundingdata.com/mcp) or a FUNDINGDATA_API_KEY for the REST API. Fund marks history and the full unreported-filings list need a paid plan.
metadata:
  publisher: Fores Media Limited
  data: https://fundingdata.com
---

# Company funding history for due diligence

One company, all years. A single company lookup returns every recorded round on every plan, including Free.

Read `references/fundingdata.md` for tool names, REST equivalents, plan limits and field meanings.

## Steps

1. **Resolve.** `resolve` (kind `company`) with the name, or with `domain` when the user gives a website. Two exact candidates for one company (twin records) → pull both and report both.

2. **Pull the company.** `company` with `fields` = `date,stage,stageRaw,stageEstimate,amountUSD,amountNative,currency,valuationUSD,instrument,leadInvestors,investors,sourceCount,citation`.
   Keep: `geo`, `country`, `sector`, `founders`, `totalRaisedUSD`, `raisedByInstrument`, `roundCount`, `rounds[]`, `investors[]`, `timeline[]` (acquisitions, IPO), `programs[]` (accelerators), `profile` (website, description, each cited), `keyPeople[]` (with an API key or OAuth), `latestFundMarks`.
   REST: `GET /v1/company?name=…&fields=…`.
   Instrument: a company lookup returns every instrument (equity, debt, grant, secondary). Keep them all, show `instrument` per row, and state that the history covers every instrument.

3. **Check the rounds that need it.** Call `round` (id) for: the latest two rounds; any round whose `citation.title` states a different amount or valuation from the record; any round with `sourceCount` 1. Read `evidence[]` (which source each field came from, which sources corroborate) and `corrections[]`.

4. **Fund marks.** `fund_marks` (paid plans; not in the Free tool list): per quarter-end period and share class, the number of mutual funds holding, median / min / max price per share and total value held, each cited to the SEC N-PORT filing. On Free, report `latestFundMarks` from step 2 and say that the history needs a paid plan.

5. **Unreported filings (paid plans).** On Free, skip this call: the Free answer ignores `q` and returns a fixed preview of other issuers' filings, which costs records and says nothing about this company. A Free account shows as `fund_marks` missing from the MCP tool list, `planLimit.plan` `free` on an earlier answer, or plan `free` from `GET /v1/usage` (not metered). In the output, write the Free answer's `planLimit.info`: "SEC filings without press coverage are part of the paid plans."
   On paid plans: `unreported_filings` with `q` = the company name and `days: 400`: SEC Form D placements that no press-reported round matches. A Form D filed under a different legal name will not match a name search; say so when the result is empty.

6. **Write the history** (format below).

## Output format

```markdown
## <Company>: funding history (as of <date>)

HQ <country> · sector <sector> · founders <names> · website <domain>
Total disclosed: $<total>M (equity $<x>M, debt $<y>M, secondary $<z>M) across <n> rounds; <k> rounds undisclosed.

| Date | Stage (as reported) | Instrument | Amount | Valuation | Lead(s) | Sources | Link |
|---|---|---|---|---|---|---|---|

Valuation path: …
Investors and the first round each appears in: …
Founders and key people: name, role, status (confirmed / reported / former), number of sources.
Mutual-fund marks: …
SEC Form D filings with no matching press report: …
Data notes: gaps, single-source rows, headline vs record differences, name variants.
Not covered by this data: ownership stakes, terms, revenue, cap table.

Data as of <as_of>. Source: FundingData (https://fundingdata.com).
```

Amounts in USD millions with one decimal; give the native amount too when the currency is not USD. "Undisclosed" for `amountUSD: null`. Stage as recorded; when `stage` is null, "not stated (estimate: X)" from `stageEstimate`, or "not stated" when there is no estimate (see `references/fundingdata.md`).

## Rules

- Keep secondaries (tender offers, `instrument: secondary`) and debt apart from primary equity. Money from a tender goes to existing holders, not the company.
- Do not assess the company, its prospects or its investors. Report the record.
- List investor names as recorded. Different spellings of what may be one firm (for example "Wellington" and "Wellington Management") are listed separately and mentioned in the data notes.
- When a headline and the record differ, give both with their sources; do not pick one.

## Records used

The `company` answer counts one record per round plus one per investor name; each `round` check counts the investors listed on that round; `resolve` over MCP counts its candidates (REST `/v1/resolve` counts none). The example used 75 records in 6 calls on a Free key.

## Example

`examples/2026-12-08-elevenlabs.md`: ElevenLabs.
