# Phase 218 first local rollout

November 29, 2026, America/Cambridge_Bay. Status: first local increment implemented and tested. Phase 218 remains in progress. Nothing was committed, pushed, deployed or posted to social media in this increment.

## Implemented

- Two working article prototypes, 1,642 words combined: dependable power and housing delivery. These are not the full commissioned flagships or completed editions.
- A development-only collection and two reading pages under `/labs/public-value/`, with source-linked prose, accessible tables, responsive charts, methods, source fingerprints and explicit review status.
- Eight EIA observations for annual US utility-scale net generation and sales, 2022–2025. The power JSON download reproduces the same data and provenance used in the page.
- Eighteen CMHC observations distributed by Statistics Canada: starts and completions for Calgary, Toronto and Vancouver CMAs, 2020–2022. Every selected total reconciles to its dwelling-type components. Housing is explicitly historical; its public download is held.
- Original input files and checksums, deterministic extraction, and tests that reject missing or duplicate observations, changed source files, invalid values, units, flags and mismatched comparison boundaries.
- A saved inventory of all 24 Phase 217 cases. Nine existing exact Atlas links are retained. Fifteen narrative cases still need individual identity audits. This is a metadata inventory, not a claim of 24 new primary-source reviews or the completed thirty-case commissioning exercise.
- A ten-edition rollout registry that keeps completed editorial deliverables and accepted data features at zero until their actual completion gates are met.

The draft route generator returns no paths in production mode. The local development view does not load the production GA4 script. No navigation, catalog, search, sitemap, existing project identity, historical evidence decision or series-admission registry was changed to count these prototypes as published work.

## Social package

The owner confirmed an existing X account and no other social accounts. The [social plan](social/phase218-social-rollout-plan.md) now starts with X. LinkedIn remains an optional second stage, not a prerequisite or an account created by this work.

The [readable draft review](social/phase218-draft-review.md) contains a four-week calendar with three posts per week, twelve source-linked X drafts with campaign URLs and checked text budgets, and longer versions retained for possible LinkedIn use. The [structured draft bank](social/phase218-draft-bank.json) also contains four held Phase 218 publication templates, two six-slide carousel scripts and two short-video scripts. These are scripts and copy, not finished graphics, recordings, scheduled posts or publication receipts.

The initial twelve posts point to published Phase 217 readings. Phase 218 promotion waits for the corresponding exact article to be approved and live. Before social launch, confirm the X handle, posting owner, starting week and exact first-week copy/assets. No password is needed in the repository or in chat.

## Findings that affect the next increment

The downloaded housing archive contains no 2023 or 2024 rows, although it contains 2025. The prototype uses the contiguous historical 2020–2022 slice rather than interpolate or treat absent rows as zero. The missing recent rows and census-boundary changes must be reconciled before presenting a current-market trend. See the [housing source audit](research/phase218-housing-source-audit.md).

The housing source carries CMHC-specific reuse conditions, not Statistics Canada's general open licence. Attribution is included, but the public download route is deliberately absent pending review of recipient terms and the distribution flow. This is a release gate, not a claim that all use of the data is prohibited.

The EIA feature is reproducible annual context, not a reliability test. Generation excludes the separate small-scale solar estimate; sales are not total demand. Their difference is not treated as losses or spare capacity. See the [power source audit](research/phase218-power-source-audit.md).

Neither feature has received the project's applicable admission decision or independent subject review. The full phase still requires at least three accepted data features; the remaining four candidate sources have not been newly acquired in this increment.

## Validation actually completed

The final logged targeted run is `outputs/validation/phase218-2026-11-30T04-04-26.516Z/results.json`. Its commands completed with exit 0:

| Check | Observed result |
| --- | --- |
| Phase 218 source and content tests | 26 reproduced observations, two draft articles, 22 negative checks, 24-case inventory, 16 social drafts, two carousel scripts and two video scripts |
| Phase 217 regression | All 87 readings and exact review bindings preserved; 24 negative checks passed |
| Astro diagnostics | 1,295 files checked; zero errors, zero warnings, four existing hints |
| Local rendered-output checks | Collection and both stories returned 200; all 26 chart/table observations matched the derived inputs; power download matched; housing download returned the intended 404; no production GA4 script |
| Git diff whitespace check | Passed for tracked changes; new authored files were also checked before handoff |

Browser review inspected both stories at desktop width 1,280 and mobile width 390. The observed views had no page-level horizontal overflow, clear source-period labels and readable chart values. Housing displayed three CMA panels, eighteen chart rows and eighteen table rows, with no download link. Power displayed eight chart rows and eight table rows. The observed housing page had no broken fragment targets or browser console errors. This is bounded QA, not a general accessibility certification or a user study.

The first diagnostic run found one implicit chart-row type error; it was corrected before the successful final run. The first development-server attempt timed out. A separately approved local preview restart succeeded without dependency installation or a security-setting change. The preview server was stopped after testing.

No full production build, candidate acceptance, post-build release verification, VPS staging, rollback exercise or live deployment was performed for Phase 218. Those gates remain for the publishable wave; the prior Phase 217 acceptance is not reused as acceptance of these new files. The Phase 216 stewardship clock and remaining obligations are unchanged.

## Continue from here

1. Resolve the recent housing source gap and recipient-terms presentation; review the power methods and both prototypes before admitting any data.
2. Finish the thirty-case commissioning and fifteen remaining identity audits. Extend exact existing cases where appropriate instead of creating duplicates.
3. Expand housing and power into complete flagships, dossiers, comparisons, answers and translations; develop computing and materials next.
4. Acquire and test the remaining water, weather, mineral and transport candidates, with at least three accepted features required for the full phase.
5. Integrate accepted content into the existing reader surfaces, run full candidate/build/release checks and request an exact-candidate publication decision.
6. Launch the X pilot only after account and content approval. Treat observed readership and questions as inputs to the next month's plan.

For local continuation, run `npm run phase218:generate` and `npm run phase218:test` from `app` using the repaired Node runtime. `npm run phase218:validate-local` runs logged targeted checks. With a development server on `127.0.0.1:4322`, add `-- --preview` to include the rendered-output check. These commands do not publish anything.
