# Phase 217 — Frontier Systems in Practice

Authorized for local implementation by the owner's instruction, “Move forward with your ambitious content package,” on November 29, 2026. Publication, Phase 216 completion, full-v1 promotion and measured-series admission remain separate decisions.

## Reader outcome

Explain what is changing, what prevents delivery, and what it means for named places and people. Connect the existing seventeen-topic, five-layer reference through six question-led editions: compute infrastructure; housing and infrastructure delivery; automation in public life; materials and manufacturing; water, food and adaptation; science to useful capability.

## Authorized production target

- Six substantive flagship analyses.
- Twenty-four case studies, primarily connected to existing canonical identities; at least twelve outside the United States and at least four world regions.
- Twelve comparative essays with explicit limits on comparison.
- Thirty-six concise factual/method questions and answers.
- One cross-edition synthesis, What It Takes to Build the Future.
- Eight translated readings: four selected English analyses in French-Canadian and Latin-American Spanish.
- Three bounded dataset assessments; no measured series is shipped unless its actual identity, method, periods, units, denominator and revision lineage support admission.

Counts are content targets, not instructions to invent facts or add duplicate project identities. Cases describe the scope established by dated artifacts, not a blanket claim of current operation. Unresolved evidence is visible. Existing Phase 60/61 appointments and historical inputs are not rewritten by this editorial expansion.

## Delivery and acceptance

Research exact primary sources; write useful narrative; integrate existing identities, catalog/search and sitemap; preserve citations in each language; test source bindings, depth, uniqueness, navigation, translation equivalence and production output. Run the existing full candidate/build/release checks. Preserve the live November 26 release and rollback path. Record actual validation terminal results and any failures.

The content is AI-authored and AI-reviewed under the existing owner policy, not independently human reviewed. An integration date is not a source-publication date. Source inspection is bounded, not a claim that all linked endpoints or every later artifact have been checked. Research and local implementation can overlap Phase 216 stewardship without completing it.

## Implementation contract

Each edition is one JSON file under `app/src/data/phase217/`. Root fields: `id`, `slug`, `title`, `question`, `summary`, `topics` (strings), `source_cutoff` (YYYY-MM-DD), `sources`, `articles`, `translations`.

Each source: `id` (unique across the entire package, prefixed by edition slug), `title`, `url` (exact HTTPS primary artifact), `publisher`, `published_date` (string or null; never guessed), `inspected_date`, `scope`, `limitations`. Inspection date records actual retrieval; an inaccessible URL cannot be presented as inspected substantive evidence.

Each English article: `id`, `slug` (globally unique), `kind` (`analysis`, `case`, `comparison`, `answer`), `title`, `summary`, `sections` (objects with `heading`, `paragraphs` string array, `source_ids` string array), `takeaways` (string array), `limits`, `next_evidence`, `related_slugs` (array). Cases also have `country`, `region`, `canonical_route` (existing exact local route or null). No Markdown or HTML markup is embedded in prose; citations render from source IDs. One analysis, four cases, two comparisons and six answers per edition.

Depth targets: analysis at least 850 words; case at least 300; comparison at least 350; answer at least 90. Words include substantive summary, sections, takeaways and boundaries. These are minimum checks, not a replacement for editorial judgment. No boilerplate duplication to meet thresholds.

Translations preserve the selected analysis's full section/paragraph structure, source ID sets, quantitative claims and limitations. Each has the article fields above, `kind: translation`, `language: fr-CA` or `es-419`, `translation_of` (English article ID), and no separate case identity. Translations are eight additional readings, not eight new English findings.

Do not modify package dependencies, immutable historical fixtures, evidence ledgers, existing translations, source dates, credentials or deployment state to satisfy this contract. Current additive integration and meaningful regression checks may be extended without weakening earlier assertions.
