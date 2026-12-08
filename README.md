# fundingdata-skills

Agent skills for startup funding research with [FundingData](https://fundingdata.com) data. Each skill is a folder with a `SKILL.md` in the [Agent Skills](https://agentskills.io) format, a copy of the shared FundingData reference, and one example: a dated snapshot of a run against the live data.

The skills call FundingData through its MCP server (`https://fundingdata.com/mcp`) when it is connected, or through the REST API with a key in `FUNDINGDATA_API_KEY`.

## Skills

| Skill | What it does | Tools used | Example |
|---|---|---|---|
| [`investor-shortlist`](skills/investor-shortlist/SKILL.md) | Investors that led or joined rounds at a given stage, sector and market in the last 12 months, with counts, example deals and each investor's activity | `rounds_search`, `investor`, `resolve` | [Seed, AI, Germany](skills/investor-shortlist/examples/2026-12-08-seed-ai-germany.md) |
| [`competitor-funding-map`](skills/competitor-funding-map/SKILL.md) | A company's funding next to its competitors': totals, latest round, valuation, leads, shared investors, and other companies in the sector that raised | `company`, `rounds_search`, `round`, `resolve` | [Helsing](skills/competitor-funding-map/examples/2026-12-08-helsing.md) |
| [`verify-funding-claim`](skills/verify-funding-claim/SKILL.md) | A funding claim checked part by part (amount, stage, date, valuation, lead, participants, "largest") against the round record and its sources | `company`, `round`, `rounds_search`, `report_correction` | [Mistral AI Series D](skills/verify-funding-claim/examples/2026-12-08-mistral-series-d.md) |
| [`company-funding-history`](skills/company-funding-history/SKILL.md) | One company's rounds, instruments, valuations, investors, key people, mutual-fund marks and unmatched SEC Form D filings, with data notes | `company`, `round`, `fund_marks`, `unreported_filings` | [ElevenLabs](skills/company-funding-history/examples/2026-12-08-elevenlabs.md) |
| [`weekly-funding-digest`](skills/weekly-funding-digest/SKILL.md) | One week of rounds, acquisitions, IPOs and fund closes for a country, region or sector, with duplicates merged and announcements marked | `rounds_search`, `events_search` | [India, 7 days](skills/weekly-funding-digest/examples/2026-12-08-india-7-days.md) |
| [`fund-filings-watch`](skills/fund-filings-watch/SKILL.md) | New SEC Form D filings by venture funds: offering amount, amount sold, first sale, location, vehicles grouped, managers matched by name | `events_search` (`fund_filing`), `resolve` | [Form D funds, 1–7 Dec 2026](skills/fund-filings-watch/examples/2026-12-08-form-d-funds.md) |

## Install

### Claude Code

```
/plugin marketplace add foresmedia/fundingdata-skills
/plugin install fundingdata@fundingdata-skills
```

The plugin adds the six skills and the FundingData MCP server (HTTP). Claude Code lists the server as `plugin:fundingdata:fundingdata`, and its tools appear as `mcp__plugin_fundingdata_fundingdata__<tool>`. Claude picks a skill from its description; to call one directly, use `/fundingdata:<skill-name>`, for example `/fundingdata:verify-funding-claim`.

**Signing in.** Before you sign in, `claude mcp list` shows the server as `✔ Connected`: it answers the handshake and the tool list without credentials. The first tool call returns 401 with a `WWW-Authenticate` header. Sign in one of two ways:

- **OAuth, with a FundingData account:** run `/mcp`, select `plugin:fundingdata:fundingdata`, choose Authenticate and finish in the browser.
- **An API key in a header:** create a key at https://fundingdata.com/console#/keys, export it as `FUNDINGDATA_API_KEY`, and add the server yourself:

  ```bash
  claude mcp add --transport http --scope user fundingdata https://fundingdata.com/mcp --header 'Authorization: Bearer ${FUNDINGDATA_API_KEY}'
  ```

  The single quotes keep the key out of `~/.claude.json`: Claude Code reads the variable when it starts. If the variable is not set, the server fails with 401 and Claude Code does not fall back to OAuth. This entry and the plugin's have the same URL, so Claude Code connects once, using this entry: a server you add takes precedence over a plugin's.

**If you ran `claude mcp add fundingdata …` before installing the plugin,** Claude Code keeps your entry and does not connect the plugin's copy. `claude mcp list` then shows `fundingdata`, not `plugin:fundingdata:fundingdata`, and the tools appear as `mcp__fundingdata__<tool>`; the skills work with either. To use the plugin's server instead, remove yours with `claude mcp remove fundingdata --scope user` (or `--scope local`; `claude mcp get fundingdata` shows the scope).

Checked with Claude Code 2.1.333.

### Codex

Copy the folders under `skills/` into `.agents/skills/` in a repository, or into `$HOME/.agents/skills/` for every repository. Then add the MCP server to `~/.codex/config.toml` (or `.codex/config.toml` in the project):

```toml
[mcp_servers.fundingdata]
url = "https://fundingdata.com/mcp"
bearer_token_env_var = "FUNDINGDATA_API_KEY"
```

Codex sends the key from `FUNDINGDATA_API_KEY` as `Authorization: Bearer …`. To sign in with a FundingData account instead, leave out the `bearer_token_env_var` line and run `codex mcp login fundingdata`. Without the MCP server, set `FUNDINGDATA_API_KEY` and the skills use the REST API.

### Other clients that read SKILL.md folders

Copy the folders under `skills/` to the folder your client loads skills from (see its documentation). Each folder is self-contained: `SKILL.md`, `references/fundingdata.md`, `examples/`. MCP client setup for Claude Desktop, Cursor and VS Code: https://fundingdata.com/docs/mcp.

### Without the MCP server

Create a key at https://fundingdata.com/console#/keys and export it:

```bash
export FUNDINGDATA_API_KEY=fdk_...
```

The skills then call the REST routes listed in `references/fundingdata.md` with the key in the `X-Api-Key` header.

## Plan limits

A Free account returns up to 1,000 records a month and 25 rows a call, and makes up to 100 requests a day (per account, all keys together; `GET /v1/usage` shows what is left). Lists and searches cover the last 12 months and stop at 250 results however far you page (`planLimit.maxDepth`); one company, round or investor lookup covers all years. The Free MCP tool list has 9 tools: `fund_marks` is not in it. The full `unreported_filings` list and `private_placement` events also need a paid plan; the skills say so and continue without them. Plans: https://fundingdata.com/pricing.

What one run costs on Free. A Free account has 1,000 records a month; the console shows them as "Records this month: N of 1,000" with the reset date (the 1st, 00:00 UTC). Each call is one request.

How records are counted: an answer counts one record per entry in its lists. That is the rows of a search or an events list, and also the rounds and the investor names of a `company` answer, the investors listed on a `round`, the portfolio rows of an `investor` answer and the candidates of the MCP `resolve` tool. REST `/v1/resolve`, `/v1/stats`, `/v1/facets` and `/v1/usage` cost no records.

| Skill | Records in the example run | Largest part | Runs a month on Free (1,000 records) |
|---|---|---|---|
| `investor-shortlist` | 131 (10 calls) | search rows: 127 | about 7 |
| `competitor-funding-map` | 225 for a 7-company map (20 calls) | the 7 `company` calls: 153 (41 rounds + 112 investor names) | about 4 |
| `verify-funding-claim` | 64 (3 calls) | `company`: 44 (8 rounds + 36 investor names); `round`: 15 (its investors) | about 15 |
| `company-funding-history` | 75 (6 calls) | `company`: 42 (8 rounds + 34 investor names) | about 13 |
| `weekly-funding-digest` | 51 for one country and one week (5 calls) | search rows: 31 rounds + 20 events | about 19 (a weekly digest: 4 runs, about 200 records a month) |
| `fund-filings-watch` | about 95: 16 filing rows + about 80 for 20 MCP `resolve` lookups; 16 with REST `/v1/resolve` | the `resolve` candidates | about 10; about 60 with REST `/v1/resolve` |

`company-funding-history` and `competitor-funding-map` were measured on a Free key, from `GET /v1/usage` before and after the run. The other four figures apply the same counting to the answers in their example files. A Free key's searches return startup equity by default, so a Free run of the same searches can return fewer rows (28 Indian rounds instead of 31 in the digest week).

## Data licence

The code and texts in this repository are MIT-licensed, except the example files. examples/ contain FundingData records and third-party headlines: © Fores Media Limited, used under https://fundingdata.com/terms; not covered by the MIT licence. Each example file starts with a NOTICE line saying so. The data the skills fetch is not MIT-licensed either: it is licensed to the FundingData account holder under https://fundingdata.com/terms.

- Inside your organisation (research, reports, CRM, internal agents): covered by any plan. On Free, credit "Source: FundingData" on every use.
- Published outside your organisation: short extracts with "Source: FundingData" and a link. Showing records in a publication or product, or redistributing them, needs a data licence: https://fundingdata.com/pricing#licences.

## Repository layout

```
.claude-plugin/marketplace.json   Claude Code marketplace (one plugin, this folder)
.claude-plugin/plugin.json        plugin manifest, MCP server entry
references/fundingdata.md         shared reference; copied into each skill
skills/<name>/SKILL.md            the skill
skills/<name>/references/         copy of references/fundingdata.md
skills/<name>/examples/           one dated snapshot run against live data (not MIT, see Data licence)
scripts/check.mjs                 checks frontmatter, copies, examples, secrets
scripts/sync-references.mjs       copies references/fundingdata.md into each skill
```

Run the checks with Node 18 or later:

```bash
node scripts/check.mjs
```

## Corrections

When a skill finds a record that its sources contradict, it can file a correction with `report_correction` (MCP) or `POST /v1/corrections` (REST), with an evidence URL, after the user agrees. Corrections are reviewed before anything changes.

## Licence

MIT, Copyright (c) 2026 Fores Media Limited. See [LICENSE](LICENSE).
