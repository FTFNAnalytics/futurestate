import {publicValueExport} from '../../lib/phase218-public.mjs';
export const GET=()=>new Response(JSON.stringify(publicValueExport()),{headers:{'content-type':'application/json; charset=utf-8'}});
