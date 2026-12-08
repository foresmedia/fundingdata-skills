NOTICE: this file contains FundingData records and third-party headlines: © Fores Media Limited, used under https://fundingdata.com/terms; not covered by the MIT licence.

# Example: VC fund Form D filings, 2026-12-01 to 2026-12-07

Dated snapshot: run on 2026-12-08 around 09:20 UTC against the live FundingData MCP server (`https://fundingdata.com/mcp`). Every figure below is copied from the tool answers. Records change as sources are added and corrected, so a later run can return different figures.

**Request:** "Which VC funds filed a Form D last week?"

**Calls:**

| Call | Result |
|---|---|
| `events_search` `type: fund_filing, dateFrom: 2026-12-01, dateTo: 2026-12-07, limit: 25` | 16 rows, one page |
| `resolve` (kind `investor`) × 20 | name matches below |

Records, counted with the meter's rule: 16 filing rows, plus about 80 for the 20 `resolve` lookups over MCP (each counts its candidates); REST `/v1/resolve` counts none.

---

## VC fund Form D filings, 2026-12-01 – 2026-12-07

16 filings: 12 funds, 4 vehicles (a feeder, an access vehicle, an SPV and a series of a fund). Offering amounts total $1,761.8M (offering, not raised); 3 state an amount sold. The window is the date of first sale; two filings were filed with the SEC days later (Astia, Coastal).

| Filed | Fund (as filed) | Vehicle | Offering | Sold so far | First sale | Location | Investor name matches | Filing |
|---|---|---|---|---|---|---|---|---|
| 2026-12-02, amended 12-04 | Capiton Fund VII GmbH & Co. KG | fund | $435.4M | $71.3M | 2026-12-02 | Berlin, DE | no match for "Capiton" | [SEC](https://www.sec.gov/Archives/edgar/data/2159981/000215998126000001/0002159981-26-000001-index.htm) |
| 2026-12-03 | TVP Flagship Fund VI, L.P. | fund | $300.0M | not stated | 2026-12-03 | New York, NY, US | filing entity "Tribeca Venture Partners": Tribeca Venture Partners (46 deals, exact); "TVP": TVP Bitcoin Venture Fund (1) | [SEC](https://www.sec.gov/Archives/edgar/data/2167123/000123191926001670/0001231919-26-001670-index.htm) |
| 2026-12-04 | Wing Innovative Medicines Fund, L.P. | fund | $250.0M | not stated | 2026-12-04 | Palo Alto, CA, US | no match for the full name; "Wing": Wing (16, exact), Wing Venture Capital (103), Wing Ventures (12) | [SEC](https://www.sec.gov/Archives/edgar/data/2153939/000215393926000001/0002153939-26-000001-index.htm) |
| 2026-12-02 | Nomi Fund II LP | fund | $200.0M | not stated | 2026-12-02 | New York, NY, US | Nomi (1, exact) | [SEC](https://www.sec.gov/Archives/edgar/data/2168289/000216828926000001/0002168289-26-000001-index.htm) |
| 2026-12-01 | Alphaist Partners Venture Fund II, L.P. | fund | $130.0M | not stated | 2026-12-01 | Grand Cayman, KY | Alphaist Partners (1, exact) | [SEC](https://www.sec.gov/Archives/edgar/data/2164295/000123191926001657/0001231919-26-001657-index.htm) |
| 2026-12-04 | Astia Venture Fund II, LP | fund | $100.0M | $25.0M | 2026-12-01 | San Francisco, CA, US | no exact match; Astia Angels (10), Astia Fund (9) | [SEC](https://www.sec.gov/Archives/edgar/data/2166815/000216681526000001/0002166815-26-000001-index.htm) |
| 2026-12-07 | BeeGlobal India GIFT Feeder I | feeder | $80.0M | not stated | 2026-12-07 | Gandhinagar, IN | BeeGlobal (1, exact) | [SEC](https://www.sec.gov/Archives/edgar/data/2167888/000216788826000001/0002167888-26-000001-index.htm) |
| 2026-12-07 | Credence Ventures Fund III, L.P. | fund | $75.0M | not stated | 2026-12-07 | Menlo Park, CA, US | no exact match; Credence Partners (3), Credence Family Office (3), Credence (1), Credence Capital (1) | [SEC](https://www.sec.gov/Archives/edgar/data/2168106/000216810626000001/0002168106-26-000001-index.htm) |
| 2026-12-02 | Menlo Inflection AI Search Partners, L.P. | fund | $40.0M | not stated | 2026-12-02 | Menlo Park, CA, US | no match for the full name; filing entity "Menlo Ventures Management, L.P.", query "Menlo Ventures": Menlo Ventures (331, exact), Menlo Ventures Management (1), Menlo Ventures Management LP (1) | [SEC](https://www.sec.gov/Archives/edgar/data/2165229/000110465926133740/0001104659-26-133740-index.htm) |
| 2026-12-03, amended 12-07 | avra SPV VII LP | SPV | $39.0M | not stated | 2026-12-03 | Burlingame, CA, US | Avra (10, exact) | [SEC](https://www.sec.gov/Archives/edgar/data/2167786/000216778626000001/0002167786-26-000001-index.htm) |
| 2026-12-07 | Coastal Ventures VI Limited Partnership | fund | $35.0M | $12.9M | 2026-12-02 | Brunswick, ME, US | Coastal Ventures (1, exact) | [SEC](https://www.sec.gov/Archives/edgar/data/2167272/000216727226000001/0002167272-26-000001-index.htm) |
| 2026-12-04 | Decibel Investments II, LP | fund | $24.4M | not stated | 2026-12-04 | Menlo Park, CA, US | Decibel (26, exact), Decibel Partners (17), Decibel Ventures (4), Decibel VC (2) | [SEC](https://www.sec.gov/Archives/edgar/data/2166099/000123191926001679/0001231919-26-001679-index.htm) |
| 2026-12-04 | DCVC VII Access PC, LLC | access vehicle | $22.5M | not stated | 2026-12-04 | Palo Alto, CA, US | DCVC (132, exact), DCVC Bio (35), DCVC (Data Collective) (4) | [SEC](https://www.sec.gov/Archives/edgar/data/2159559/000215955926000001/0002159559-26-000001-index.htm) |
| 2026-12-02 | APV ILND 2026 LLC | fund | $15.6M | not stated | 2026-12-02 | New York, NY, US | "APV": APV Management (1), APVC (1); filing entity "Autopilot Management Company, LLC", query "Autopilot": Autopilot (2, exact), Autopilot Ventures (2) | [SEC](https://www.sec.gov/Archives/edgar/data/2139645/000213964526000002/0002139645-26-000002-index.htm) |
| 2026-12-07 | Industrious Ventures Growth XI, LLC | fund | $10.0M | not stated | 2026-12-07 | Denver, CO, US | Industrious Ventures (21, exact) | [SEC](https://www.sec.gov/Archives/edgar/data/2168970/000216897026000001/0002168970-26-000001-index.htm) |
| 2026-12-02 | Fund I, a series of Dogpatch Ventures LP | series | $5.0M | not stated | 2026-12-02 | Dublin, IE | no exact match; Dogpatch Labs (1) | [SEC](https://www.sec.gov/Archives/edgar/data/2167170/000216717026000001/0002167170-26-000001-index.htm) |

Name matches are investor names on record that share the fund's name or the name of an entity on the filing (GP or management company). None of them is a confirmed link. Related persons named on the filings, in table order: 7, 5, 2, 1, 2, 3, 5, 2, 6, 1, 2, 2, 2, 5, 1, 3. Individuals' names are not listed here.

**Notes:**

1. **Amendments.** Capiton Fund VII was amended on 2026-12-04; the row carries the amended figures (offering $435.4M, sold $71.3M). avra SPV VII was amended on 2026-12-07 with the same $39.0M offering.
2. **Filed after the first sale.** Astia Venture Fund II (first sale 2026-12-01, filed 2026-12-04) and Coastal Ventures VI (first sale 2026-12-02, filed 2026-12-07). A watch that only reads the last day would miss filings like these.
3. **Foreign issuers.** Capiton Fund VII (DE, state code 2M as filed), Alphaist Partners Venture Fund II (KY, E9), Fund I, a series of Dogpatch Ventures LP (IE, L2) have `geo: null` and the country in `issuer_country`; BeeGlobal India GIFT Feeder I has `geo: null` and `issuer_country: IN` (K7). A `geo` filter would have dropped all four.
4. **Vehicles without their main fund.** No filing for DCVC VII, a BeeGlobal India main fund or Dogpatch Ventures LP itself appears in this window.
5. **Formed.** All issuers were formed in 2026 except Coastal Ventures VI (2025).

Data as of 2026-12-08T09:13:15Z. Source: FundingData (https://fundingdata.com), from SEC EDGAR Form D filings.
