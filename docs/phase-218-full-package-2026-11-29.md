# Phase 218 — full content package

Editorial date: November 29, 2026, America/Cambridge_Bay. This report supersedes the first-increment rollout report for current build status; the original prototypes remain historical inputs.

## Current status

Publication update, November 30: the owner subsequently approved release and the hosted checks passed. Phase 218 is live; see the [publication report](phase-218-publication-2026-11-30.md). The local-build statements below preserve what was known at this report's acceptance checkpoint. Source is committed locally, not pushed to the public GitHub repository; the publication report explains the raw-data distribution boundary.

The complete 122-reading package is implemented locally. The full content, data-reproduction, review-binding, inherited regression, production-build and local release-verification sequence passed, including the receipt-bearing rebuild. All eight logged commands exited 0, finishing at `2026-11-30T06:48:19.870Z`. The bounded browser review and its retained automation limitations are described below. No Phase 218 commit, push, VPS mutation, publication or social posting has occurred.

The [machine-readable local acceptance record](research/phase218-local-acceptance-2026-11-30.json) binds the delivery inventory and actual terminal results. This completes the 122-reading package and minimum three-feature local milestone, not the six-feature data ambition or public deployment.

The owner explicitly approved the three bounded editorial data features in this chat. That decision does not authorize publication, certify project performance or admit a governed measured series.

## What is built

| Deliverable | Implemented |
| --- | ---: |
| Question-led editions | 10 |
| Flagship analyses | 10 |
| Substantial named-case readings | 30 |
| Comparative essays | 20 |
| Direct answers | 40 |
| Complete flagship translations | 20: ten fr-CA and ten es-419 |
| Cross-system syntheses | 2 |
| Total distinct editorial deliverables | 122 |
| English words, including summaries and closing notes | 66,758 |
| Primary-source entries | 116; entries are not necessarily unique URLs |
| Original explanatory diagrams | 12 |
| Curated short/deep reading paths | 4 |
| New collection HTML routes | 140 |

The ten editions cover power, computing, housing, automation, materials, water and food, discovery, space, quantum/digital trust, and finance/governance. *Why Some Futures Scale* connects the service-delivery argument. *Three Routes to 2035* is explicitly qualitative scenario analysis with assumptions and observable signposts, not a forecast.

The case set contains 23 non-US cases and six Canadian cases across six normalized world regions. Thirteen cases have an individually reviewed documented disagreement, delay, revision, interruption or mixed operating record. Missing evidence alone is not counted as failure.

Eighteen exact existing canonical bindings comprise **sixteen Atlas accounts and two reference delivery-case accounts**. They are not eighteen new Atlas projects. All twenty-four earlier Phase 217 cases have individual identity dispositions: nine exact links retained and fifteen deliberately narrative-only. No project or place portfolio count increases.

## Housing gap resolved

The earlier annual table snapshot did not contain the selected 2023 and 2024 observations. The new feature uses the separately pinned monthly Statistics Canada table 34-10-0154-01, carrying CMHC survey data, released November 18, 2026. It covers Calgary, Toronto and Vancouver CMAs from January 2023 through October 2026.

The extraction requires all 414 selected monthly cells. Its 45 display rows include complete 2023–2025 years and matched January–October 2025/2026 comparisons. Starts and completions are summed monthly flows. Units under construction use December or October period-end stock; the stock is never summed as annual production. CMAs are not municipalities, construction is not occupancy or affordability, and starts/completions are not a matched cohort conversion rate.

Fifteen independent comparisons with CMHC's September 2026 workbook and six comparisons with 2025 annual flows agree. A second AI reviewer separately recalculated all forty-five values and checked the workbook through a different reader. This is not independent-human certification.

The owner-approved reuse flow retains the CMHC adaptation acknowledgment and licence link, requires recipient acknowledgement before CSV download, and supplies no unrestricted housing JSON endpoint. The acknowledgement is a client-side terms flow, not a security control or legal certification. The earlier annual archive and historical prototype are preserved unchanged.

## Three reproduced, owner-approved editorial data features

| Feature | Selection | Display values | Important boundary |
| --- | --- | ---: | --- |
| EIA electricity | US utility-scale net generation and retail sales, 2022–2025 | 8 | Different scopes; generation minus sales is not a loss, surplus or reliability measure. |
| CMHC housing | Three CMAs, annual and matched partial-year flows/stocks | 45 | Period-end stock, actual periods, CMHC-specific reuse terms; no causal affordability claim. |
| NASA POWER | Fixed-point monthly temperature and solar context near Calgary, 2023–2025 | 72 | Grid/model/satellite context, not sensors, a climate trend or photovoltaic output. |

All 125 chart values are paired with accessible tables and derived CSV data. Source files have checksums and real retrieval timestamps. Transformation code rejects missing/duplicate housing cells, incompatible units, invalid geometry, weather fill values and inappropriate stock aggregation. NASA annual month-13 entries are excluded from monthly observations.

The three additional data ambitions remain **deferred, not completed**:

- AQUASTAT: exact country-variable export, observation flags and reuse scope still need acquisition.
- USGS: exact machine-readable release was unavailable; an official PDF alternative was identified but has not been extracted and reconciled.
- TfL: the direct report page returned an access error; an official London report is an alternative lead, not a reproduced transport dataset.

The minimum three-feature milestone is implemented, owner-approved for bounded editorial use and locally verified. The full six-feature ambition is still open. No deferred assessment is counted as a data feature, and no governed measured series is admitted.

## Integration and review

The collection is connected to the homepage, reference root, reader catalog/search, sitemap, topic desks, canonical case backlinks and data directory. The Sites workflow was applied within the established static repository architecture: no new backend, hosting service or dependency installation was needed. Twelve accessible HTML diagrams explain dependencies without inventing numerical estimates. The data views use inspectable SVG charts, exact tables and explicit units. Their horizontal scrolling keeps labels readable on narrow screens.

The editorial export contains all readings, sources, diagrams, paths and feature metadata. It deliberately excludes raw source files and CMHC observations. The article pages preserve full text, source scope, actual inspection dates, language switches, related readings and project-record links.

AI author-editor reviews and coordinator checks bind all 122 articles to exact hashes. Full translations preserve section/paragraph structure, source citations, quantities, qualifications and negations. The owner's existing AI-review policy applies. No independent human, native-language, reader-study or assistive-technology session is claimed.

Key records:

- `app/src/data/phase218/editorial-review.json`
- `app/src/data/phase218/data-use-approval.json`
- `app/src/data/phase218/data-dispositions.json`
- `app/src/data/phase218/case-balance.json`
- `docs/research/phase218-case-audit.json`
- `docs/research/phase218-data-second-review.json`

## Validation record

The first type check identified ten integration typing errors; they were corrected without dependency changes. The second check passed on 1,309 files; the subsequent complete candidate passes on 1,310 files, with zero errors, zero warnings and five hints. The focused Phase 218 test passed all 122 content bindings, data reproduction and thirty negative tests.

Early full-run attempts exposed current-inventory integration gaps: the two synthesis IDs were absent from the general content-reference registry; translation searches still expected the earlier cohort; and catalog/export assertions did not yet separate the new collection from their retained baselines. Those assertions now verify the additions separately while retaining the earlier 17-per-language, 213-reader retained cohort and 162/161/160 export inventories. Content validation and the targeted current, Phase 217 and Phase 218 suites pass. No immutable historical fixture was relaxed, and no acceptance is claimed for a failed attempt.

The `05-11-02.594Z-UPe9Vk` run was deliberately stopped to add the CMHC adaptation acknowledgment to every housing reading and the metadata export, then restarted from generation. Its partial log is not acceptance. Failed and stopped attempts are retained under `outputs/validation`.

The `05-13-25.039Z-cO2wY7` run passed the first production build, Phase 145–180 post-build checks and current-output checks, including 743,800 local references with zero missing targets. It then failed at the new Phase 218 verifier: a static-reading-only analytics assertion incorrectly rejected the data pages' separate CSV module. The correction pins that exact module's SHA-256 on only the three data routes, applies the unchanged analytics policy to the remainder, and rejects six altered/extra-script cases. The production handler also runs against inert test doubles: all 125 CSV values and their metadata, recipient-gate transitions and disabled-feature states pass. This does not accept a licence on anyone's behalf. The failed full run wrote no full validation receipt.

Successful full-run logs: `outputs/validation/2026-11-30T06-10-48.133Z-8xY7Er/`. The inner full-validation sequence wrote `204-FULL-LOCAL-VALIDATION-2026-11-30-12aa268fc70d` at `2026-11-30T06:36:41.339Z`, binding candidate `36644cbe1696ebf28bbe88b15ecfd213105b25b141db63415637706d56304163` across 4,087 artifacts. The outer receipt-bearing rebuild, reference verification, current-output checks, manifest refresh and final release verification then exited 0 at `06:48:15.169Z`. Phase 62–66 supplements and the retained prototype test also exited 0, finishing at `06:48:19.870Z`.

Final production inventory: **17,135 HTML pages, 163 top-level JSON exports, 429 updates, 833 unchanged canonical source profiles and 544 reader-catalog entries**. The final local-target audit checked 743,800 references with zero missing targets. Type checks covered 1,310 files with zero errors, zero warnings and five existing hints. Candidate/content validation, source-health metadata, current regressions, Phase 58–67 assertions, immutable Phase 145–172 checks and inherited Phase 173–204 checks passed. Source-health metadata checks are not fresh live endpoint verification. Git whitespace/diff checks passed; this is not a Git commit or publication receipt.

### Bounded browser review

The [browser review record](research/phase218-browser-review-2026-11-30.json) covers seventeen routes at widths 1,280 and 390: the hub, all ten flagships, two housing translations, three data pages and the data path. No page-level horizontal overflow was observed. All 125 chart/table values agreed at both widths. The hub, housing diagram and data-panel layouts were visually inspected; mobile data panels deliberately scroll. Keyboard skip navigation and French/Spanish switching passed. Power and weather download actions reached their preparation confirmation. Housing's initial disabled state was observed; its positive acknowledgement/download states were tested only with inert code fixtures, not a real recipient agreement.

The separate headless Chrome run failed before opening a page because its rendering process crashed; the zero-check failed receipt is preserved. The app browser provided the bounded preview alternative without disabling a sandbox or changing permissions. Its download-event capture also stalled, so no saved browser-download file or byte comparison is claimed from that tool. The subsequent direct download actions and separate production-handler CSV tests are the evidence actually obtained. The preview suppressed GA4 in responses only; built files remained unchanged. No independent human, assistive-technology or live-hosting acceptance is claimed.

## Social handoff

The user has X only; the handle and posting owner remain unconfirmed. A new twelve-post sequence covers all ten editions and both collection/synthesis framing, with three posts per week for four relative weeks after publication. All drafts fit the conservative X character budget with one shortened URL, and have distinct UTM content labels.

See `docs/social/phase218-full-package-x-review.md` and its JSON draft bank. These supplement the earlier sixteen concepts, carousel scripts and short-video scripts. No calendar appointments, posts, accounts, paid tools, image/video assets or external outreach were created. Exact copy, live destinations and posting authority must be approved before scheduling.

## Release boundary

Phase 217 remains the live release; its rollback is untouched. Phase 218 requires an exact-candidate commit/publication approval and the applicable staging/live checks before deployment. No Git or hosting acceptance is inferred from local tests.

The next deployment must retain the current Phase 217 root, `/srv/ftfn-staging/20261129-phase217/site`, as a rollback candidate and leave unrelated sites, DNS, email and analytics configuration unchanged. Hosted download/recipient flows should be included in the staged checks. Existing unrelated untracked workspace files were preserved; a future approved commit must stage only the intended Phase 218 changes, not the whole untracked workspace.

Phase 60/61 source receipts and Phase 216's real thirty-day stewardship are unchanged. The original November 26 launch clock is not reset or completed by this content package.
