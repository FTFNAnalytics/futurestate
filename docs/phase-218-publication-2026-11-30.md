# Phase 218 publication

**From Possibility to Public Value is live at [ftfn.io](https://ftfn.io/reference/public-value/).** Activation was verified November 30, 2026 at 00:05:39 MST (07:05:39 UTC), America/Cambridge_Bay. The external public suite finished successfully at 07:07:12 UTC.

The [machine publication receipt](../deployment/phase-218-publication-2026-11-30.json) supersedes the deployment status in the earlier local-delivery report. It does not rewrite that historical acceptance record.

## Published package

The release adds ten connected editions with 122 readings, including twenty full French and Spanish flagship translations, thirty named cases, twelve explanatory diagrams and four reading paths. Three reproduced editorial data features cover EIA electricity, CMHC housing and NASA POWER weather context, with 125 display values. The housing 2023/2024 gap is resolved by the pinned monthly release; partial-year flows and period-end stock remain distinct.

The reader catalog now contains 544 entries. All 140 collection routes are live. AQUASTAT, USGS and TfL remain deferred; the minimum three-feature milestone is published, not the six-feature ambition. No new governed measured series, project identity, evidence decision or project-performance certification is inferred.

## Exact release and acceptance

- Local source commit: `c899bf542b37a39c970e2b72e450e2e8822dc7bb`, branch `codex/phase218-release`.
- Candidate: `36644cbe1696ebf28bbe88b15ecfd213105b25b141db63415637706d56304163`.
- Full validation receipt: `204-FULL-LOCAL-VALIDATION-2026-11-30-12aa268fc70d`, binding 4,087 artifacts.
- All eight local commands exited 0. The receipt-bearing rebuild and release verification finished at 06:48:15 UTC; supplementary checks finished at 06:48:19 UTC.
- All **22,504** uploaded static files matched the output manifest. The archive is 214,860,173 bytes; expanded output is 1,183,076,235 bytes.
- **163** private-hosted checks passed, including all new routes, data controls, exact chart/table/CSV payload values, reviewed download-module bytes and the proposed Nginx configuration.
- **166** VPS public checks and **167** external checks passed after activation. External checks used ordinary public DNS and normal certificate validation.
- All **22,359** retained Phase 217 files matched their original manifest.

The checks include old collection access, current evidence exports, stylesheet, sitemap, images, an existing downloadable archive, byte-range responses, conditional GETs, hidden-file/missing-route 404s, and apex/www redirects preserving paths and queries. Each sampled/new HTML response retains exactly the approved GA4 loader/configuration. Google loader HTTP 200 is not a fresh GA4 dashboard event-receipt check.

Live browser checks confirmed the ten-edition hub, the 544-entry catalog, an exact-title search opening the new electricity analysis, French/Spanish edition switching and the housing feature's 45 visible values. Its terms checkbox remained unchecked and its CSV button disabled. The collection tab was retained as the user-facing result.

No real CMHC recipient agreement was accepted on anyone's behalf. All three hosted CSV payloads and the exact handler match the locally tested production output; positive terms/CSV transitions were tested with inert fixtures during local validation. Saved browser-download file capture remains unverified, as already disclosed in the local report. This bounded review is not independent human or assistive-technology acceptance.

## Source repository boundary

The source is **committed locally, not pushed or merged on GitHub**. The existing GitHub repository is public, while the local source commit includes pinned CMHC research inputs and supporting housing JSON. Publishing this branch unchanged would create a separate unrestricted raw-data distribution path outside the approved recipient-acknowledgment flow.

The public site package excludes raw research files, supporting monthly cells and unrestricted housing JSON endpoints. The editorial collection export includes articles and feature metadata, not the observations. Before a future public GitHub push, separate the restricted reproduction inputs/source-data distribution from the public-source package and review that packaging. This operational precaution is not a legal determination. No repository privacy or access settings were changed.

## Retained rollback

Current live root: `/srv/ftfn-staging/20261129-phase218/site`.

Retain Phase 217 at `/srv/ftfn-staging/20261129-phase217/site`, plus its manifest and package under that release's `control/` directory. The exact prior FTFN configuration is saved at `/srv/ftfn-staging/20261129-phase218/control/previous-ftfn.conf`, SHA-256 `479dc77ed46a707bc859960b311ebe13590c977229887f6c1b09de80cb81cdfc`.

The live configuration hash after activation is `4fdba1e00ec8f865a49d9200dc27c650c80ddf0fa7cbb52c5352d3eeb61cd1ab`. The local release harness at `outputs/phase218-release-2026-11-29/run.mjs` has a guarded `rollback` mode: it requires that exact live configuration, verifies the retained Phase 217 manifest and files, restores only the saved FTFN configuration, validates/reloads Nginx and checks the restored public site. Do not invoke rollback without applicable authority or overwrite intervening configuration changes. No public rollback was necessary.

The isolated preview listener was stopped. The shared Nginx master remained active, and unrelated loaded configuration files were unchanged. Preserve the active certificate-renewal webroot and hook:

- `/srv/ftfn-staging/20261126-reference-beta/production-prep/acme`
- `/srv/ftfn-staging/20261126-reference-beta/production-prep/control/reload-ftfn-certificate.sh`

## Unchanged boundaries

No DNS, Google Workspace email, GA4 settings, security controls, dependency installation or other hosted project was changed. Unrelated untracked workspace files and rejected/duplicate research inputs were preserved. The Hostinger safety workflow was applied to the existing SSH/VPS release mechanism; no new hosting service or access grant was created.

The twelve X launch posts remain drafts, with no posts or schedules created. Phase 216's original November 26 launch/stewardship clock remains unchanged; its thirty-day requirement is not completed or restarted. Evidence Cycle 001 and owner-controlled admissions are not closed by this content release.

Detailed logs and checksums: `outputs/phase218-release-2026-11-29/`. Full local validation: `outputs/validation/2026-11-30T06-10-48.133Z-8xY7Er/results.json`.
