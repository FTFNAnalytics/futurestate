# Phase 218 public source and reproduction inputs

The Phase 218 application, published editorial readings, extraction code, source metadata and release records can be shared through the public Futurestate repository without uploading its raw housing data. The full validated local snapshot and live site remain unchanged.

The public branch starts from public main at `b4971a2a576e619c16613070ee0ddf6989dcaae0`. It does not descend from the local Phase 218 commits that contain the raw inputs. Deleting a file in a later commit would not remove that file from the earlier history.

## What stays outside public Git

`deployment/phase218-public-source-policy.json` identifies twelve files excluded from the public branch: five official CMHC/Statistics Canada input files, two derived housing JSON files, one historical prototype containing observations, two numerical test fixtures, and two numerical review/source-audit records. The hash-only manifest records their expected paths, sizes and SHA-256 fingerprints.

The existing [CMHC terms](https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/housing-data/cmhc-licence-agreement-use-of-data) require recipient agreement for redistribution. The owner-approved site retains attribution and a recipient-acknowledgment CSV flow. This separate source-packaging precaution avoids adding an unrestricted raw-data route through GitHub; it is not a legal assessment or a claim that the checkbox prevents extraction from rendered pages.

Published editorial readings and their CMHC acknowledgments remain in the repository. Numerical raw/derived tables, numerical evidence reports and complete expected-value arrays do not. EIA and NASA source snapshots remain available with their provenance.

## Building and reproducing

**A public clone alone is not the complete production build input.** Do not treat the saved full-validation receipt as a successful build of a clone missing its licensed inputs. No placeholder data, skipped assertions or zero-filled series is supplied.

1. Read the CMHC terms and arrange lawful access to the exact reproduction inputs. Original publisher acquisition links are in the public provenance and extractor files. A current download may differ from the pinned November 29 retrieval.
2. A maintainer with authorized access to the retained full snapshot can supply the twelve exact files to the paths in the manifest, outside Git tracking. This task does not automatically download them or accept any terms.
3. Run `node deployment/scripts/check-phase218-public-source.mjs inputs`. Missing files or mismatched fingerprints exit with code 2 and a path-specific explanation.
4. Run `node deployment/scripts/check-phase218-public-source.mjs hydrated`. This recomputes the same 4,087-artifact candidate and validates the original exact receipt.
5. With the existing compatible runtime and dependencies, run the documented full application validation before a new production release. Source inspection and fingerprint checks are not a substitute for executing a changed build.

The validated live candidate remains `36644cbe1696ebf28bbe88b15ecfd213105b25b141db63415637706d56304163`, receipt `204-FULL-LOCAL-VALIDATION-2026-11-30-12aa268fc70d`. The public packaging adds documentation and release tooling, not altered application content. A maintainer should never force-add the excluded inputs or push the local full-evidence branch to this public remote.

## Publication checks

The packaging verifier checks every retained file against the source manifest, verifies that excluded files are absent from the public checkout and Git index, and rejects their known blob objects in the new branch history. A separate hydrated verification reconstructs the original candidate using the authorized local inputs. The public snapshot is then restored to its no-private-input state before pushing.

The scoped token-pattern scan is not a guarantee against arbitrary sensitive prose. Retained application files match the already reviewed source exactly, and only the intended Phase 218 changes and Phase 219 planning/tooling additions are included. Unrelated workspace files, generated site output, private credentials and rejected/duplicate research archives are not packaged.

The [Phase 218 publication report](phase-218-publication-2026-11-30.md) remains the dated VPS release record. Its statement that no push had occurred describes that earlier checkpoint. This public-source branch is a subsequent repository operation and does not redeploy FTFN or replace Phase 217's retained rollback.

## Next content phase

The [Phase 219 work package](work-packages/phase-219-operating-outcomes-costs-and-tradeoffs.md) sets the next editorial scope. The accompanying commissioning manifest separates new work from revisions, translations, data carry-over and interactive explainers.
