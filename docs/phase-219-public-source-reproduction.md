# Phase 219 public source and reproduction

Phase 219 extends the clean public Phase 218 lineage at `f10407505224eef7aea25d59537844395f17c653`. It must not merge or push the local full-evidence branch, whose history contains restricted housing inputs. A later deletion would not remove earlier Git objects.

The inherited twelve-file CMHC boundary remains unchanged. The complete USGS Mineral Commodity Summaries PDF is also kept as a local reproduction input: the site republishes only selected statistical rows and an attributed transcription, not the document's mixed third-party content. The two public-source policies list the exclusions. No exclusion deletes an original local input.

The public source includes the TfL CSV, Eurostat Spain JSON-stat selection, attributed USGS transcription, six editorial programs, three new reproduced features, transformations, tools, tests and social drafts. The unrestricted editorial JSON contains data descriptions but no licensed housing observation rows. Housing observations remain in the attributed page and recipient-acknowledgement download flow. Synthetic tool defaults are explicitly not measured CMHC data.

## Exact reproduction

A public clone is intentionally not a complete production build input. Maintainers need lawful access to the thirteen exact files identified by the generated hash-only manifest. Do not replace them with zeroes, a different vintage or skipped tests. The original acquisition URLs and hashes remain in the public provenance. This procedure does not accept terms or automatically download source files.

The preparation script requires a dedicated clean worktree at the recorded public base and a valid full local receipt for the exact candidate. It copies only scoped current files, leaves the older public manifest as history, excludes private inputs and records retained-file and private-input fingerprints. The checker supports:

- `snapshot`: exact copied files, excluded paths and full reachable history, before staging.
- `public`: the same checks plus exact indexed public blobs.
- `hydrated`: exact privately supplied inputs and recomputation of the full candidate digest and receipt. This is a fingerprint check, not a fresh production build.

Use `node deployment/scripts/check-phase219-public-source.mjs MODE` in the prepared worktree. Remove only the temporary privately supplied copies from that worktree before any public staging or push, verifying their exact paths and hashes first. Keep the full workspace originals intact. The public check rejects known private blob IDs, private paths and full-evidence commits anywhere in reachable history.

## Publication boundary

These scripts do not commit, push or deploy. The exact candidate needs its release decision and completed local/hosted checks. The public Phase 218 release remains the rollback target; Phase 217 and certificate-renewal dependencies are also retained. No DNS, Google Workspace email, analytics property or other VPS project changes are part of this package.

Social files are drafts. Confirm the X handle, posting owner and exact copy before any scheduling or publication. External human review and reader sessions have not occurred; AI review is labeled as such. Phase 216's original thirty-day stewardship checkpoint remains separate.
