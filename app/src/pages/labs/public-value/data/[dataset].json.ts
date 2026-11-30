import {datasets} from '../../../../lib/phase218.mjs';
export function getStaticPaths(){return import.meta.env.DEV ? [{params:{dataset:'power'}}] : [];}
export function GET(){
  const data=datasets.find(d=>d.id==='power');
  return new Response(JSON.stringify(data,null,2)+'\n',{headers:{'Content-Type':'application/json; charset=utf-8','X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'}});
}
