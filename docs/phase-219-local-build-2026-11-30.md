# Phase 219 local build and conditional release

November 30, 2026, America/Cambridge_Bay. This is the current build account; the commissioning manifest remains the historical plan, not a completion ledger.

## December 1 acceptance follow-through

This dated follow-through supersedes the pending browser-approval statements below; those paragraphs retain the earlier checkpoint. The owner explicitly approved the local CMHC acknowledgement and requested a supported alternative for the remaining download test. Original-page checks now cover housing flow/stock selectors, power baseline changes, narrow weather/housing layouts and complete French/Spanish guide navigation, in addition to all four calculator checks.

The in-app browser ran the unchanged production CSV module in a local-only capture harness after the licence checkbox was acknowledged. The actual generated Blob was saved at 2026-11-30T23:47:49.326Z: 7,980 bytes, 45 rows, SHA-256 `e8fb97facd121cd8c6a5275f8b365dbaa8647519a76a4b4f4e3cc326e8b05da6`. Every value, column, attribution and terms line matched the independent expected CSV. On December 1, a separate HTTP download of the captured file matched the same hash. The test-only adapter is not deployed and does not change the candidate or create a production housing endpoint. Browser-managed native save remains unverified because the documented capture/save APIs stalled; the alternative test does not relabel those attempts as passes. See [bounded browser acceptance](../deployment/phase219-browser-acceptance-2026-12-01.json).

VPS staging was refreshed at 2026-12-01T16:09:42.900593Z. All 22,640 candidate files, 22,504 retained Phase 218 rollback files, 297 hosted checks and the proposed configuration passed again, with shared live configuration unchanged. The original November 30 staging receipt remains intact alongside `staging-verified-release-refresh.json`. Final local release verification and publication status are recorded separately; this paragraph alone does not claim a public switch.

## Delivered content

The six operating-outcomes programs contain 108 reviewed editorial deliverables: 72 new English readings, 24 substantive existing-case revisions and twelve complete guide translations (six Canadian French and six Latin American Spanish). The English accounts total 71,659 words; 92 source entries carry dated scope and limitation notes. The package has six guides, eighteen comparisons, thirty-six direct answers, twelve investigations and the separately counted revisions/translations. The revisions retain the existing case identities.

The three carried-over data products are reproduced TfL journeys, selected USGS mineral statistics and an explicitly reviewed Eurostat Spain water selection. The latter is an official alternative, not an AQUASTAT reproduction. The owner subsequently approved bounded AQUASTAT use; no FAO observations were acquired or silently substituted. The electricity, housing and weather snapshots have three new views without changing their original source-inspection dates. Across all views there are 277 rows, with original flags, missingness, units and provenance retained. Housing remains subject to CMHC attribution and recipient acknowledgement, without an unrestricted CSV or observation JSON endpoint.

Four local-only explanatory calculators cover service windows, construction cohorts, cost boundaries and service interruptions. Their defaults are synthetic, not project measurements. Twenty-four X posts and six image briefs are drafted, not scheduled or posted. See the [external-review and reader-session plan](phase-219-external-review-and-reader-plan.md); no human review or participant session is claimed.

## Completed local checks

The full logged sequence at `outputs/validation/2026-11-30T08-53-01.389Z-mkFtAV/results.json` finished at **2026-11-30T09:22:55.981Z**, with all eight requested commands exiting zero. It includes candidate/content and source-metadata checks, current-state and immutable historical assertions, production builds, post-build and full release verification, Phase 62–66 supplements and the retained Phase 218 prototype tests. Metadata checks are not fresh live-source inspections.

- Exact candidate: `87cd1a3d620d5f63a38be7769dc614820ee889a4f8d8878d6864534eca806839`.
- Immutable local receipt: `204-FULL-LOCAL-VALIDATION-2026-11-30-fa9ebc7bd825`.
- Bound artifacts: 4,126; production snapshot: 17,264 HTML pages, 164 top-level JSON exports, 430 update entries and 652 catalog records.
- Phase 219 checks: 108 exact editorial-review hashes; 152 numerical/reproduction checks; 39 calculation/boundary checks; 125 new production routes; exact rendered text, citations, translations, revision backlinks and sitemap entries.
- Production-handler fixtures execute all six CSV handlers and four calculators, retaining missing/withheld/strict-bound values and testing the housing acknowledgement gate. These are labeled inert fixtures, not browser-file captures.
- Direct local HTTP inspection at `2026-11-30T17:20:36.685Z` passed all 125 pages, both owned assets, the editorial JSON and five actual unrestricted CSV downloads. Their bytes match the production output. The unrestricted housing CSV returns 404.
- `git diff --check` passed. Earlier reference-index, translation-count and JSON-inventory integration failures were repaired before the successful full run; immutable historical counts were preserved separately.

## Browser scope and remaining acceptance

The app browser verified all four calculators with keyboard submission and valid/invalid/zero cases. It confirmed stale-result clearing, cohort-overrun rejection, the separate observed housing disclosure, zero-year unavailable annual cost, and zero-event unavailable recovery time. A 390-pixel viewport check showed the energy form without page overflow. The water table visibly retains estimates and missing years rather than zeroes.

The browser download-event API stalled and did not yield a saved file. A later direct button attempt was interrupted; it is not a passed capture or proof of a site defect. Do not repeat the stalled download-event workflow or resume interrupted browser automation without applicable fresh authority. The five HTTP files and production-handler fixtures are real separate checks, not a claim that the browser-save limitation is resolved. A local CMHC acknowledgement/download test has been requested from the owner; it has not yet been approved or performed at this checkpoint. Finish the remaining responsive data-view, language-navigation and saved-download checks before treating the conditional release as accepted.

## Public source and release boundary

The owner approved conditional Phase 219 commit, public-source push and publication after all local and hosted checks pass, retaining Phase 218 for rollback. This does not authorize social posting. The clean branch is `codex/phase219-release`, based on `f10407505224eef7aea25d59537844395f17c653`, in `outputs/phase219-public-source-2026-11-30`. Sixty-six audited public files plus their manifest are staged, not committed or pushed at this checkpoint. Thirteen private reproduction inputs are excluded. Complete reachable-history and exact-index checks passed. Temporarily supplying those exact inputs reproduced the same candidate digest; all thirteen temporary copies were removed afterward, leaving the originals intact.

The static archive contains 22,640 files, 1,187,185,157 expanded bytes and 215,688,642 compressed bytes. Its SHA-256 is `63c2b38bf97f76ae663c6c0c2dc5c3225324cb8d27d50b0d04a33d8db7272668`. Staging root `/srv/ftfn-staging/20261130-phase219` was prepared at `2026-11-30T17:33:01.536602Z` without changing public configuration. Upload completed successfully. At `2026-11-30T17:38:20.966832Z`, all 22,640 candidate files, 22,504 retained Phase 218 rollback files, the proposed production configuration and 297 loopback-hosted checks passed. The temporary preview stopped and the shared configuration snapshot was unchanged. See the [bounded staging receipt](../deployment/phase219-staging-2026-11-30.json) and original logs under `outputs/phase219-release-2026-11-30`. Refresh hosted checks before activation if the one-hour staging window expires; do not remove or overwrite the earlier receipt.

Phase 218 remains the live/rollback candidate `36644cbe1696ebf28bbe88b15ecfd213105b25b141db63415637706d56304163` at `/srv/ftfn-staging/20261129-phase218/site`. Preserve Phase 217 and the existing certificate-renewal dependencies as well. No DNS, email, analytics property, access-control or unrelated VPS project change is part of this release. Phase 216's original thirty-day stewardship and all evidence/project admissions remain separate.

**Current disposition: content implemented and full local validation passed; release acceptance still open. Do not announce Phase 219 as live or complete until its remaining acceptance and hosted checks are recorded.**
