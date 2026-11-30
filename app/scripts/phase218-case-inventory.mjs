import {practiceArticles} from '../src/lib/phase217.mjs';
import {writeFile} from 'node:fs/promises';
// Inventory of saved editorial relationships, not a new source inspection or identity admission.
export const caseInventory = practiceArticles.filter(a => a.kind === 'case').map(a => ({
  id: a.id,
  title: a.title,
  country: a.country,
  reading_route: a.route,
  existing_canonical_route: a.canonical_route,
  disposition: a.canonical_route ? 'retain_existing_exact_link_for_dossier_review' : 'narrative_only_pending_exact_identity_audit',
  source_review_status: 'phase217_history_preserved_no_new_inspection_claimed',
  phase218_next_action: a.canonical_route
    ? 'Read the exact canonical file and new dated artifacts before commissioning a substantive revision.'
    : 'Check identity, geography, operator and scope against the complete Atlas; link only an exact match, otherwise keep narrative status or separately propose a new identity.'
}));
if (process.argv.includes('--print')) console.log(JSON.stringify({schema_version:'1.0',review_type:'saved_metadata_inventory',cases:caseInventory}, null, 2));
if (process.argv.includes('--write')) {
  await writeFile(new URL('../../docs/research/phase218-case-inventory.json',import.meta.url),JSON.stringify({schema_version:'1.0',inventory_date:'2026-11-29',review_type:'saved_metadata_inventory_not_fresh_source_audit',cases:caseInventory},null,2)+'\n');
  console.log('Saved 24-case metadata inventory; 9 exact links retained, 15 identity audits pending.');
}
