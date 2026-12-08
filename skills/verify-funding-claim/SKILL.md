---
name: verify-funding-claim
description: Checks a funding claim — a headline, tweet, press release line, pitch deck slide or analyst note — against FundingData's cited round records, part by part (amount, currency, stage, date, valuation, lead investor, participants, totals, "largest" claims), and returns a verdict per part with the sources the record was built from. Use when someone asks whether a funding announcement or figure is right, to fact-check a round before publishing, or to compare a claim with what was reported.
license: MIT
compatibility: Needs the FundingData MCP server (https://fundingdata.com/mcp) or a FUNDINGDATA_API_KEY for the REST API.
metadata:
  publisher: Fores Media Limited
  data: https://fundingdata.com
---

# Verify a funding claim

Splits a claim into checkable parts and compares each with the round record and its evidence. The record is what cited sources reported, not ground truth: the output says what the record holds and where it came from, and leaves the judgement to the reader.

Read `references/fundingdata.md` for tool names, REST equivalents, plan limits and field meanings.

## Steps

1. **Split the claim** into parts: company; amount and currency; stage; date or month; valuation (pre/post if stated); lead investor(s); other named participants; cumulative totals ("has now raised $X"); comparisons ("largest", "first", "biggest in Europe this year"). Write the parts down before calling anything.

2. **Find the company.** `resolve` (kind `company`); with a website, `resolve` with `domain`. No match → the verdict for every part is "Not in the record", and say so plainly: absence from the record does not make a claim false.

3. **Find the round.** `company` with `fields` = `date,stage,stageEstimate,instrument,amountUSD,amountNative,currency,valuationUSD,leadInvestors,citation`. A company lookup returns every instrument (equity, debt, grant, secondary); keep them all and give each candidate's `instrument`. A claim about an equity round is checked against equity rows (a claim that names debt, against debt rows); a row of another instrument with a similar amount, such as a debt facility or a tender offer (`secondary`), is listed as a different instrument, not as a match. Candidate rounds: date within 45 days of the claimed date, or amount in the claimed currency within 10 %. Several candidates (an extension, a second close, a duplicate row) → list all of them and check the claim against each. A claimed date later than the company's `lastDate` → "Not in the record yet".

4. **Read the round.** `round` with the id. Use `amountNative` + `currency` for the amount, `investors[]` and `leadInvestors` for names, `evidence[]` for sources (`extracted_from` is the source the fields were read from; `corroborates` are other reports of the same round; `verification` entries are later checks), `corrections[]` for changed fields, `sourceCount`.

5. **Compare each part** and give one verdict per part:

   | Verdict | When |
   |---|---|
   | Matches | Same value, or the same value at the claim's rounding ("€3bn" vs €3,000.0M) |
   | Partly | The record agrees and adds something the claim leaves out (a co-lead, a later extension) |
   | Differs | The record holds a different value; give both |
   | Not in the record | The record has no value for this part (`null`), or no matching round |

   - **Currency:** compare in the claim's currency using `amountNative`. When the claim uses another currency, convert with the record's own rate (`fxRate` / `eurRate` in the `round` answer) and say so. Valuations are stored in USD only: convert the same way.
   - **Lead:** "led by X" against `leadInvestors`. X alone → Matches; X with others → Partly (co-led); X only in `investors[]` → Differs (participant, not lead); `leadInvestors: []` → the sources name no lead.
   - **Participants:** look for each name in `investors[]`; use `resolve` (kind `investor`) before calling a name missing.
   - **Totals:** compare with `totalRaisedUSD`, which counts disclosed amounts only.
   - **Comparisons:** run the narrowest `rounds_search` that matches the claim's scope (sector, `geo`, dates, `sort: amount_desc`, small `limit`, `fields` including `instrument`). Leave `instrument` unset for a claim about funding rounds: the default `venture` (startup equity) compares equity with equity. Only when the claim covers all capital raised ("largest financing", "including debt") use `instrument: all`, and give each larger row's instrument. State the scope and the instrument used, and list any larger rows with their sources. On the Free plan lists cover the last 12 months only; a claim about a longer period cannot be checked there.

6. **Write the result** (format below). Do not merge the parts into a single true/false.

7. **Corrections.** If the user has a primary source showing the record is wrong, offer to file it with `report_correction` (needs an API key or OAuth: `recordId`, `field`, `proposedValue`, `evidenceUrl`). File only when the user says so.

## Output format

```markdown
## Claim check: "<claim as given>"

Round: <company>, <date> <stage>, <instrument>, record <id> (https://fundingdata.com/r/<id>), <sourceCount> sources.
Comparison scope: <filters>, instrument <venture | all>.

| Part | Claim | Record | Verdict |
|---|---|---|---|
| Amount | €3bn | €3,000.0M ($3,484.2M) | Matches |

Sources the record was read from: <extracted_from publisher + link>; corroborated by <publishers>.
Later checks and corrections: …
Other rows that bear on the claim: …

Data as of <as_of>. Source: FundingData (https://fundingdata.com).
```

## Rules

- Quote the claim exactly as given.
- Every "Record" cell comes from a tool answer. Do not fill gaps from memory or from the claim itself.
- A comparison claim gets "Matches" only when no larger row exists in the stated scope; say how the scope was set.
- Keep the verdict words above; do not add "true", "false", "misleading".

## Records used

The `company` answer counts its rounds plus its investor names; the `round` answer counts the investors listed on it; a comparison search counts its rows. The example's 3 calls count 64 records (44 + 15 + 5).

## Example

`examples/2026-12-08-mistral-series-d.md`: a claim about Mistral AI's Series D.
