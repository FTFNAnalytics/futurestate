# Phase 217 content expansion

November 29, 2026. Frontier Systems in Practice is implemented, fully validated and now published after the owner's subsequent approval. The final release verification and Phase 62–66 supplement passed. See the [publication report](phase-217-publication-2026-11-29.md) for the actual hosted checks, live candidate and retained rollback release; the build observations below preserve their original local scope.

## Delivered content

The package contains 87 readings and 35,713 words: six flagship analyses, 24 cases, twelve comparisons, 36 direct answers, eight complete translations and one cross-edition synthesis, *What It Takes to Build the Future*. Forty-five primary-source entries preserve publication and inspection dates, attribution, scope and retrieval limits.

| Edition | Selected cases |
| --- | --- |
| Powering the Compute Economy | Hornsdale, Manatee, Ireland's data-centre connection policy, Singapore's resource envelope |
| Building Places That Work | Seestadt Aspern, Auckland City Rail Link, Gautrain, Jakarta MRT |
| Automation in Public Life | Waymo in San Francisco, Punggol shuttles, Changi baggage tractors, EH216-S production certification |
| The Materials-to-Manufacturing Chain | Thacker Pass, HYBRIT, SALCOS, TSMC Arizona |
| Water, Food and Climate Adaptation | NEWater, Room for the River, Morocco RESWAG, eastern India land levelling |
| From Scientific Breakthrough to Useful Capability | AlphaFold DB, RIKEN–IBM–Fugaku, NIF ignition, ATLAS open data |

Nineteen of 24 cases are outside the United States. Nine cases connect to exact existing Atlas identities with reciprocal links. Fifteen are new narrative cases, not new counted projects. This is a deliberate change from the work package's initial preference for primarily existing identities: broader case coverage is delivered without borrowing another project's identity or increasing the 100-project/70-place portfolio.

Four analyses—compute, places, automation and materials—have complete French-Canadian and Latin-American Spanish versions. The original 34 translations remain unchanged. The combined reader catalog grows from 335 to 422 entries.

## Reader integration

The entry point is `/reference/in-practice/`. Six edition indexes and 87 reading pages produce 94 new collection routes. The home page, reference page, catalog, search, sitemap and data directory link the collection. The complete data export is `/data/frontier-systems-in-practice.json`.

Each reading displays its evidence boundary, section citations, source dates and scope, next useful evidence and related readings. Translations retain the full section/paragraph and citation structure, with reciprocal language links and HTML language metadata. Source annotations retain their editorial language explicitly.

The three measurement assessments cover AQUASTAT, NASA POWER and ATLAS research open data. All remain documentation-level findings with explicit acquisition/reproduction requirements. No numerical observation, series, chart, ranking or operating admission was invented.

## Editorial review and evidence boundaries

The package is AI-authored and AI-reviewed, not independently human reviewed. Edition authors checked the substantive text against retrieved primary material and reviewed translation fidelity. The coordinating review checked scope, source metadata and selected primary artifacts. `app/src/data/phase217/editorial-review.json` binds all 87 exact reading hashes, source metadata and measurement assessments to this review.

Some underlying material is historical, undated owner description, abstract-level evidence, landing-page text or indexed official text. Those limits are visible beside the citations. A November 29 inspection is not a newly issued instrument or proof of an operating outcome. A permission, construction milestone, accepted asset and recurring service remain different findings.

Phase 60/61 decisions, the original translations, historical phase fixtures, portfolio eligibility and the Phase 216 launch/stewardship clock are unchanged. The local content build did not alter the hosted release. The subsequent authorized publication replaces the served content while retaining the November 26 release, DNS, certificate renewal and GA4 configuration as recorded in the publication report.

## Validation record

- Astro check passed with zero errors and zero warnings; four hints remain. Logged run: `outputs/validation/2026-11-30T01-20-49.814Z-ZdINGt`.
- The Phase 217 source-level suite passed: exact inventory, review hashes, search bindings, citation relationships, translation structure and 24 negative mutations.
- Initial full attempt `2026-11-30T01-24-25.874Z-AvMvgN` stopped at content-reference validation because the announcement used an unregistered phase label. No full receipt was written. The announcement now references seven actual readings, and the validator resolves the new reader collection against its catalog routes.
- Run `2026-11-30T01-28-46.087Z-xc9zUu` passed the corrected content and Phase 217 checks, generation and inherited phase assertions, then stopped at the old current-catalog cohort count (`300 !== 213`). No full receipt was written. The current assertion now verifies the retained cohort unchanged, the exact additional 87 readings separately, and the retained 34 plus eight new translations; it does not change any historical fixture.
- Run `2026-11-30T01-33-21.669Z-GUMIsA` stopped at the explicit JSON-export count (`162 !== 161`). The inventory contract now requires the new exact export while separately retaining the preceding 161/160 counts and negative substitution tests.
- Run `2026-11-30T01-37-13.758Z-4ikB5I` stopped at the build-order guard. The build now starts with the retained `current:test`, followed by `phase217:test`, then Astro checks and production generation. The existing guard was not weakened.
- Run `outputs/validation/2026-11-30T01-41-07.331Z-GiDWLZ` passed its first full validation stage and wrote receipt `204-FULL-LOCAL-VALIDATION-2026-11-29-f3b3fb61d850` at `2026-11-30T02:10:19.997Z` (November 29 locally). It binds candidate `ad0236b9971878a856139c41d219dfcbe033ca2b73fc58a5e9982204d8ea571f` across 4,050 artifacts. The receipt-embedding rebuild, outer verification and final release verification completed with exit 0 at `2026-11-30T02:30:12.921Z`. All five Phase 62–66 supplement commands also exited 0, finishing at `2026-11-30T02:30:24.695Z` (November 29, 19:30 MST). The enclosing logged command exited 0. None of the failed attempts wrote a full acceptance receipt.
- Dedicated production verification passed in `outputs/validation/2026-11-30T02-00-43.441Z-d0vFYY`: all 94 collection routes, exact reading text/citations/language, nine canonical backlinks, sitemap, export and catalog identities, local targets and compressed-page budgets.

The completed full run includes candidate/content validation, source-health metadata, current regressions, inherited phase assertions, production build, post-build verification and release verification. The final output contains 16,991 HTML pages, 162 top-level JSON exports, 428 update records and 833 canonical source profiles, with zero missing local targets. Source-health metadata is not live endpoint verification. A generation result or intermediate passing command alone is not acceptance; the terminal results above record the completed sequence.

After the handoff edits, a fresh read-only digest computation confirmed the same candidate and valid receipt binding, and the build manifest retained both identifiers. `git diff --check` passed. Unrelated worktree files were preserved.

## Browser checks

The actual production files were served only on loopback for preview. The hub was visually inspected at the default desktop viewport and a 390 × 844 mobile viewport; reading text, navigation and controls remained readable. The compute edition, English analysis, French and Spanish versions, section anchor and Hornsdale case-to-Atlas round-trip were exercised. The existing Atlas account displayed the reciprocal new-reading link.

Live catalog search returned the single matching MW/MWh question. French + Translation returned 21 entries (seventeen retained plus four new); keyboard submission worked. A browser mouse-dispatch timeout was reconciled before using keyboard submission. These are bounded developer observations, not independent accessibility certification or a human research study.

Preview-only response headers blocked Google Analytics. The initial broad script restriction also blocked the catalog's inlined module; the preview was corrected to permit that exact module hash while retaining the analytics/network block, after which search passed. Production HTML, GA4 configuration and VPS settings were not changed. The temporary tab was closed, viewport override reset and both owned preview-process instances stopped; the loopback endpoint then refused connections.

## Publication boundary

Subsequent November 29 owner decision: publication of this exact candidate was approved, conditional on passing deployment checks and retaining the November 26 GA4 release for rollback. See `deployment/phase-217-owner-approval-2026-11-29.json`. The checks passed and publication is recorded separately in `deployment/phase-217-publication-2026-11-29.json`.

The initial task authorized only the local content build; no external write occurred during that initial stage. The later owner approval authorized the commit and hosted release, which are now complete. Phase 216's real thirty-day stewardship remains separate; the original November 26 launch clock is not restarted by these readings.
