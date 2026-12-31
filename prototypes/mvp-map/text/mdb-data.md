<!-- Text of the MVP Map page, version 1798666181-f0ef, exported 31 Dec 2026. Drawn, not edited. -->

# Models and Database > Data  (#mdb-data)

MODELS AND DATABASE
Data

What is stored, how big it is, which models use it and its limits. All of it stays on Aram's Mac.

Statistics database
59.4 GB
aia_data.db ARAM'S MAC ONLY Statistics database

playtest_db/aia_data.db

What it is: The large store of economic and sector statistics for many countries.

What is inside: About 59.4 GB (04-12-2026): 1,834 datasets, 110 million series, 1.46 billion values, from 12 sources (mostly Eurostat; also ILO, US BLS, Comext trade, World Bank, US Fed and BEA, SEC). Long format: dataset, series, observation, plus label and geo tables.

Who changes it: Filled by playtest_db/fetch.py, ingest.py and collect_bulk.py, run on the Mac.

Rules: It holds values into 2026 with no built-in cut, so every query used for a fit or test applies the 31-12-2025 cut itself. Held file: the master.db build checks it is unchanged.

Why it matters: Country, sector, cost and price models and every new pipeline model draw on it.

All files and terms ›

Economic and sector statistics for many countries, from 12 sources: Eurostat (most of it), ILO, US BLS, Comext trade, World Bank, US Fed and BEA, SEC.

1,834 datasets, 110 million series, 1.46 billion values

Used by

industry_profit, cost_and_price, labour (planned), new pipeline models

Limits

Revised values overwrite earlier ones today; vintages not kept yet. Attached read-only to master.db.

Czech company register
27.5 GB
cz_company.db ARAM'S MAC ONLY Czech company register

backtest/cz_company.db

What it is: Every Czech company and its register history.

What is inside: About 27.5 GB: 5.8 million companies, 224 million register entries, 89 million rows from the statistical register RES; also a sample of accounts and deeds.

Who changes it: Built by backtest/cz_registry.py (sealed) and cz_accounts.py on the Mac.

Rules: Held file: its SHA-256 is recorded and checked by versions 50 and 54; opened read-only.

Why it matters: It feeds the Czech insolvency model (D4) and the master database's Czech companies.

All files and terms ›

Every Czech company and its register history, plus the statistical register RES.

5.8 million companies, 224 million register entries, 89 million RES rows

Used by

insolvency_d4, company_failure (Czech variants), master.db

Limits

Held file never changed; its fingerprint is checked by versions 50 and 54.

Czech insolvency register (ISIR)
9.7 GB
cz_isir.db ARAM'S MAC ONLY Czech insolvency register (ISIR)

backtest/cz_isir.db

What it is: Every insolvency case event published in Czechia.

What is inside: About 9.7 GB: 82 million events and 18 million party records (debtors, creditors). Tables event and party.

Who changes it: Filled by backtest/isir_sync.py on the Mac.

Rules: Held file with recorded hash; the master.db build must finish before a new ISIR fetch writes to it. The March-May 2026 event surge (ticket R8-06) was checked in version 53 (address-change service events) and cleared on 30-11-2026; the later-month fetch is checked by versions 58 and 60 before use.

Why it matters: It gives the Czech insolvency outcomes and creditor/petition signals.

All files and terms ›

Every insolvency case event in Czechia, with party records (debtors, creditors).

82 million events, 18 million party records

Used by

insolvency_d4 (outcomes and creditor and petition inputs)

Limits

The 2026 event surge (R8-06) sits in service events (address changes), which D4 never reads; cleared 30-11-2026. Frozen until the version-54 live ranking is sealed.

Danish annual reports
2.6 GB
dk_company.db ARAM'S MAC ONLY Danish annual reports

backtest/dk_company.db

What it is: Annual reports filed in Denmark.

What is inside: About 2.6 GB: 4.1 million reports and 7.8 million figures. Company status (bankrupt, dissolved) is not held.

Who changes it: Built by backtest/dk_index.py and dk_facts.py.

Why it matters: Used by the Danish exit model; Denmark is third in the country order for new models.

All files and terms ›

Annual reports filed in Denmark.

4.1 million reports, 7.8 million figures

Used by

company_failure dk

Limits

No register status (CVR) for a default label; Denmark is out of master.db v1.

US company filings (SEC)
2.3 GB
company.db ARAM'S MAC ONLY US company filings (SEC)

backtest/company.db

What it is: Filings of US listed companies from the SEC.

What is inside: About 2.3 GB: 2.1 million companies, 1.9 million filings, 9.7 million figures. The root-level company.db is an empty file; this one is the authoritative copy.

Who changes it: Built by backtest/build_company_db.py.

Rules: Authoritative copy named by the owner (3f(9)).

Why it matters: Used by the US exit model and the acquisitions (deals) model.

All files and terms ›

Filings of US listed companies.

2.1 million companies, 1.9 million filings, 9.7 million figures

Used by

company_failure us, deals

Limits

Listed filers only; private firms need paid sources.

Czech public contracts register
0.85 GB
cz_contracts.db ARAM'S MAC ONLY Czech public contracts register

backtest/cz_contracts.db

What it is: Contracts the Czech state signs with companies.

What is inside: About 0.85 GB: 9.6 million contract versions, July 2016 to June 2026 (the held file also has the months 2026-07 to 2026-10 loaded before the version-54 lock). A separate copy, backtest/cz_contracts_live_2026-11-30.db, adds 2026-11 for the live ranking (amendment 54-A4).

Who changes it: Built by backtest/cz_contracts.py; the copy by backtest/contracts_copy.py, run by the owner.

Rules: Held file, hash equal to the version-54 stage-0 seal; never changed; new months go only into the copy.

Why it matters: Version 54 uses it to measure how much public money a firm handles (exposure).

All files and terms ›

Contracts the Czech state signs with companies, July 2016 to June 2026.

9.6 million contract versions

Used by

insolvency_d4 version 54 (exposure)

Limits

The live ranking uses a separate copy with November 2026 appended (54-A4); the held file is unchanged.

Slovak accounts register (RUZ)
0.58 GB
sk_company.db ARAM'S MAC ONLY Slovak accounts register (RÚZ)

backtest/sk_company.db and backtest/sk_units.db

What it is: Accounts of Slovak companies from the Slovak register of financial statements (RÚZ).

What is inside: sk_company.db about 0.58 GB: 2.6 million companies, 10.5 million reports, stored as raw API JSON. sk_units.db is the authoritative full load of units (the copy in playtest_db is empty). No Slovak insolvency or deletion source is held.

Who changes it: Built by backtest/sk_ruz.py and its keep-running scripts.

Why it matters: Slovakia is first in the order of new countries; master.db already holds 477,192 Slovak companies.

All files and terms ›

Accounts of Slovak companies.

2.6 million companies, 10.5 million reports

Used by

Slovak exit model (planned); Slovak entities in master.db

Limits

No outcome source held for Slovakia.

EU listed companies (ESEF)
0.33 GB
esef.db ARAM'S MAC ONLY EU listed companies (ESEF)

backtest/esef.db

What it is: Annual reports of EU listed companies in the EU's electronic reporting format (ESEF).

What is inside: About 0.33 GB: 28 thousand filings and 2.2 million figures, for period ends 2021-2024.

Who changes it: Built by backtest/esef_index.py and esef_facts.py.

Why it matters: Used by the EU exit model.

All files and terms ›

Annual reports of EU listed companies.

28 thousand filings, 2.2 million figures

Used by

company_failure eu

Limits

Listed issuers are off in master.db v1.

Czech company accounts (V4FinBench)
0.08 GB
v4fin_cz.db ARAM'S MAC ONLY Czech company accounts (V4FinBench)

backtest/v4fin_cz.db

What it is: Balance sheets and income statements of Czech firms from the V4FinBench data set.

What is inside: About 0.08 GB: 58 thousand firm-years (31,117 matched to the register, fiscal years 2013-2018).

Who changes it: Built by backtest/v4fin_cz.py.

Rules: Commercial rights of the underlying EMIS data are unverified.

Why it matters: Used by the Czech accounts-based exit model (cz_v4b).

All files and terms ›

Balance sheets and income statements of Czech firms.

58 thousand firm-years

Used by

company_failure cz_v4b

Limits

A sample, joined by name; no full Czech accounts source is held.

Source catalogue
0.02 GB
aia_reference.db ARAM'S MAC ONLY Source catalogue

playtest_db/aia_reference.db

What it is: The catalogue of where each kind of data can be downloaded, with licence information.

What is inside: About 0.02 GB: 20 sources and 33,135 catalogue entries, plus a log of every downloaded file with its checksum. The column licence_verified is built from the owner's licence confirmations.

Who changes it: Rebuilt by playtest_db/build_reference.py.

Rules: A series counts as licence-verified only if the owner's confirmation file lists it.

Why it matters: The pipeline uses it to plan data for a new model and to show the licence check at the owner click.

All files and terms ›

Where each kind of data can be downloaded, with licence evidence per source.

20 sources, 33,135 catalogue entries

Used by

pipeline data plan; the owner's licence check at the click

Limits

A licence counts as verified only through the owner's confirmation list.

Raw downloads
63 GB
raw/ ARAM'S MAC ONLY Raw downloads

playtest_db/raw/

What it is: The folder of every downloaded file, kept exactly as fetched.

What is inside: About 63 GB: for example SEC notes 26 GB, V4FinBench 9.5 GB, UK accounts 7 GB, EU tender notices (TED) 1 GB, Latvian open data 0.74 GB, GLEIF identifiers, US Fed series, BIS, fuel prices. Pipeline downloads get names of their own (pipeline_<request_id>_...), hold-out downloads holdout_2026_<date>_...

Who changes it: Written by fetch.py and the pipeline's download steps on the Mac; not in git.

Rules: Never edited or deleted (two owner-approved exceptions on 26-11-2026).

Why it matters: Every database and every model fit can be traced back to these exact files by their hashes.

All files and terms ›

Source files for the databases: SEC notes, V4FinBench, UK accounts, EU tender notices (TED), Latvian register files, legal entity identifiers, US Fed series, BIS, fuel prices.

SEC notes 26 GB, V4FinBench 9.5 GB, UK accounts 7 GB, TED 1 GB, Latvia 0.74 GB

Used by

the databases above; Latvian models read the register files directly

Limits

Never changed after download; provenance kept as long as a registered model depends on them.

Master database
not recorded in the repository (cap: 60 GB with the hold-out file)
master.db ARAM'S MAC ONLY The master database

playtest_db/master.db

What it is: One shared data layer across countries and sources: companies, identifiers, links between companies, dated events, financial statements, observations, each row with its source snapshot.

What is inside: SQLite, at most 60 GB by owner ruling. Built on the Mac on 07-12-2026 with every build check passed: 739,918 Czech, 309,780 Latvian and 477,192 Slovak companies. It stores events, never outcome labels; every row carries known_at (when it became known). Version 1 holds Czech insolvency-case counts per company (no case numbers or persons) and Latvian SIA and AS firms.

Who changes it: Built only by playtest_db/build_master_db.py, run by the project owner on the Mac.

Rules: Read only through master_access.py. No natural persons and no sole traders. No Czech or Latvian event dated after 31-12-2025 is ingested before the version-54 stage-1 seal. The held source files it reads from are never changed.

Why it matters: It is the data base the router and all new firm models read from, with the time cut built in.

All files and terms ›

Companies, identifiers, attributes, links, dated events and statements across countries, each row with known_at and its source snapshot.

739,918 Czech, 309,780 Latvian, 477,192 Slovak companies (built 07-12-2026)

Used by

router (firm facts), version 63, new pipeline models

Limits

Nothing dated after 31-12-2025; no natural persons or sole proprietors; Denmark and listed issuers out of v1.

2026 hold-out file
not recorded in the repository
holdout_2026.db SEALED, ARAM'S MAC ONLY The 2026 hold-out file

playtest_db/holdout_2026.db

What it is: A separate database that holds every 2026-dated row from which an outcome could be worked out. It is the blind test sample for new models.

What is inside: Same tables as master.db plus series_obs for published statistics. The builder sends each row here or to master.db by its dates. Series data for a model's test are loaded only after 2026 is published, through the pipeline's holdout-download step.

Who changes it: Written by build_master_db.py and the holdout-download step on the Mac.

Rules: Opened only by the guard (read_holdout), once per registered test step. Nobody reads its values by hand; agents never read it.

Why it matters: Keeping 2026 apart is what makes the single test of each new model honest.

All files and terms ›

Every 2026 row from which an outcome could be derived, and 2026 statistical series after publication.

Counts stay on the Mac by rule; never shown.

Used by

the registered test step of each model, through the guard only

Limits

Read once per test; Czech and Latvian 2026 rows not loaded before the version-54 stage-1 seal.

Licence confirmations
small text file
licence_confirmations.json PRIVATE REPOSITORY Owner licence confirmations

playtest_db/licence_confirmations.json

What it is: The project owner's list of data licences that the owner has checked and confirmed, source by source and series by series.

What is inside: Each entry: source, date confirmed, the licence text and URL copied word for word, evidence (page, date read, quote) and an explicit list of series codes. On main at 08-12-2026: Eurostat (confirmed 07-12-2026 for lc_lci_lev, sts_inppd_m, sts_copi_q, bd_size; EU and EFTA countries) and the six Latvian open-data files (CC0, confirmed 08-12-2026).

Who changes it: Only the project owner adds an entry. The agent researches a licence page and proposes an entry; the owner accepts it before it is committed.

Rules: No wildcards. If the source's licence text or URL changes later, the entry lapses. A source without a licence URL cannot be confirmed. No click is possible on an unverified licence.

Why it matters: It is the legal gate before any data reach a model that might answer a question.

All files and terms ›

The owner's confirmed licences: source, exact series codes, date, evidence, licence text and address.

Eurostat (4 datasets, EU and EFTA) and six Latvian register files (CC0), as of 08-12-2026

Used by

pipeline requests and the click screen

Limits

No wildcard; a change in the licence page makes it lapse.

Hold-out ledger
small text file
reads.jsonl PRIVATE REPOSITORY The hold-out ledger

model_store/holdout/reads.jsonl

What it is: An append-only log with one line for every read, pending check or refusal of the 2026 hold-out.

What is inside: Each line names the test step, request, owner click, pre-registration hash, test-code hash, git reference, the declared bounds (tables, types, countries, dates) and a hash of the rows read; never a count or a row. Lines are chained by the hash of the previous line. It also holds 'earlier reads' already logged, for example three Latvian ones (v50-lv-outcomes-2026h1, v54-lv-outcomes-w1, 25b-lv-sealed-forecast-2026).

Who changes it: Written by the guard (master_access.py) on the Mac; the project owner commits and pushes each new line right after the call.

Rules: Append-only. A crash after a read still uses up the read; a rerun needs a new pre-registration and an owner ruling. Row counts go to a separate untracked local file.

Why it matters: It is the public record that each model's 2026 test was read once and only once.

All files and terms ›

One hash-chained line per guard read, pending check or refusal, plus the logged earlier reads of 2026 data.

Three Latvian earlier reads (07-12-2026) and request C's pending line (08-12-2026)

Used by

the guard (refuses a second read); click screens (disclose earlier reads)

Limits

Row counts kept only in a separate file on the Mac.

State as of 08-12-2026. Written from the AIA repository, the binding model plan and the project owner's rulings. Every file named here is explained where it appears and under Files and terms.
