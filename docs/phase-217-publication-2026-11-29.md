# Phase 217 is live

Frontier Systems in Practice is live at [ftfn.io/reference/in-practice/](https://ftfn.io/reference/in-practice/). Public deployment was verified on November 29, 2026 at **19:45:43 MST** (`2026-11-30T02:45:43.792063Z`); external checks finished at 19:46:44 MST.

The owner approved committing and publishing the exact Phase 217 candidate after deployment checks, retaining the previous release for rollback. Source commit `6e2a0661fe164df9231e8d137174e46476efefed` was merged through [PR 9](https://github.com/FTFNAnalytics/futurestate/pull/9) into main at `03e404cfb14e50d48e47d3c83477281c44a56203`. The commit contains 39 scoped files. Unrelated untracked work was not included. A bounded credential-pattern scan and exact-byte check passed across 10,337 staged/indexed source files.

## Published content and checks

The release adds 87 readings / 35,713 words across six editions: six analyses, 24 cases, twelve comparisons, 36 answers, eight complete translations and a synthesis. The catalog now contains 422 entries. Nine exact Atlas backlinks preserve the existing portfolio identities. Three measurement assessments remain documentation-level and admit no numerical series. AI authorship/review remains explicit; publication does not imply independent human review or project-stage advancement.

- Candidate `ad0236b9971878a856139c41d219dfcbe033ca2b73fc58a5e9982204d8ea571f` retained the valid full local receipt `204-FULL-LOCAL-VALIDATION-2026-11-29-f3b3fb61d850` across 4,050 bound artifacts. The completed validation includes the receipt-bearing rebuild, final release verification and Phase 62–66 supplement. No source change or new build was substituted during deployment.
- All **22,359** extracted static files matched the local manifest, including sizes and SHA-256. Archive membership and paths were checked before extraction. All **22,261** files in the November 26 GA4 rollback release also matched its retained manifest.
- **110 private checks** passed, including all 94 new collection routes and representative existing pages, JSON, assets, download delivery, hidden-file/missing-route 404s, range 206 and conditional 304. The private listener was stopped afterward.
- The combined production configuration passed before activation. Only FTFN's document root, release label and candidate header changed; the shared Nginx master remained active and unrelated loaded configurations stayed byte-identical.
- **113 VPS public checks** and **116 external public checks** passed. External requests used normal DNS and certificate verification, including apex/www redirects with path/query preservation, all 94 new routes, the full collection export, existing content and the unchanged Google tag loader.
- The live browser rendered the collection, showed 422 catalog entries, returned the single MW/MWh question and opened its complete cited reading. The collection tab was left available. Earlier local desktop/mobile and translation checks remain recorded in the content report; this public smoke check is not a new independent accessibility certification.

The first isolated Nginx preflight failed because its temporary configuration directory changed resolution of an existing relative include. The harness was repaired with isolated links to the existing include files. Verification resumed against the exact extracted tree, without overwriting or deleting it; the complete checks then passed. The failed attempt remains in the logs. The public site was unchanged during that repair.

## Active release and rollback

- Live root: `/srv/ftfn-staging/20261129-phase217/site`.
- Retained rollback root: `/srv/ftfn-staging/20261126-ga4/site`.
- Retained prior configuration: `/srv/ftfn-staging/20261129-phase217/control/previous-ftfn.conf`, SHA-256 `7f94695caeecddb36d3ed1250adc5894804a942cebff8675ca726ffdcfc3bdc6`.
- Current configuration SHA-256: `479dc77ed46a707bc859960b311ebe13590c977229887f6c1b09de80cb81cdfc`.

The local release helper at `outputs/phase217-release-2026-11-29/run.mjs` supports a guarded `rollback` mode. It first requires the current configuration to match this deployed release and validates the retained old tree, then restores only FTFN's prior configuration, tests Nginx, gracefully reloads and verifies the old public candidate. Reconcile intervening changes rather than bypassing guards. This release did not require a public rollback; availability and exact-byte integrity of the retained release were checked, not a new post-activation rollback rehearsal.

Retain the original active certificate renewal webroot `/srv/ftfn-staging/20261126-reference-beta/production-prep/acme` and its `control/reload-ftfn-certificate.sh` hook. Renewal settings, timer and certificate checks passed unchanged. No DNS, email, security-setting, dependency or unrelated-host change occurred. GA4 property `G-8DR04KSE6W` is retained; this task did not re-query its dashboard.

The original November 26 launch/stewardship start remains `2026-11-26T20:30:58.781417Z`; this content update does not restart it. Phase 216, full-v1 promotion and Evidence Cycle 001 completion remain separate.

Machine record: [publication receipt](../deployment/phase-217-publication-2026-11-29.json). Raw execution evidence, private server hashes/backups and packaging helpers remain under `outputs/phase217-release-2026-11-29/`; they are not included in the public source commit. Content and full validation details: [delivery report](phase-217-content-expansion-2026-11-29.md).
