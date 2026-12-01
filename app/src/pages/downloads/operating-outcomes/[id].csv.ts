import {operatingDatasets,dataViewRows,derivedCsv} from '../../../lib/phase219-data-view.mjs';
// Only openly redistributable selections get an unrestricted static download.
// Housing remains exclusively behind the recipient acknowledgement on its page.
export function getStaticPaths(){return operatingDatasets.filter(d=>d.id!=='housing-current'&&d.public_download_enabled).map(d=>({params:{id:d.id},props:{dataset:d}}));}
export function GET({props}:any){const d=props.dataset;return new Response(derivedCsv({...d,rows:dataViewRows(d)}),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':`attachment; filename="ftfn-operating-${d.id}-2026-11-30.csv"`}});}
