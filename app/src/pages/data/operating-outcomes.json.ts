import {operatingExport} from '../../lib/phase219.mjs';
export function GET(){return new Response(JSON.stringify(operatingExport()),{headers:{'Content-Type':'application/json; charset=utf-8'}});}
