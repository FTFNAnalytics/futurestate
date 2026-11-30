import {practiceExport} from '../../lib/phase217.mjs';
export const GET = () => new Response(JSON.stringify(practiceExport()), {headers:{'Content-Type':'application/json; charset=utf-8'}});
