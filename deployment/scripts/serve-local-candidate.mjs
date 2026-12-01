import http from 'node:http';
import {createReadStream} from 'node:fs';
import {stat,realpath} from 'node:fs/promises';
import {resolve,dirname,extname,sep,basename} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=await realpath(resolve(dirname(fileURLToPath(import.meta.url)),'../../app/dist'));
const port=Number(process.argv[2]??4322);if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Use an unprivileged local port.');
const mime={'.html':'text/html; charset=utf-8','.json':'application/json; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.csv':'text/csv; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
 try{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
  const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  let file=resolve(root,'.'+pathname);if(file!==root&&!file.startsWith(root+sep))throw Error('Outside candidate');
  if((await stat(file)).isDirectory())file=resolve(file,'index.html');
  file=await realpath(file);if(!file.startsWith(root+sep))throw Error('Outside candidate');
  const info=await stat(file);if(!info.isFile())throw Error('Not a file');
  const headers={'Content-Type':mime[extname(file)]??'application/octet-stream','Content-Length':String(info.size),'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  if(extname(file)==='.csv')headers['Content-Disposition']=`attachment; filename="${basename(file)}"`;
  res.writeHead(200,headers);if(req.method==='HEAD')res.end();else createReadStream(file).pipe(res);
 }catch{res.writeHead(404,{'Content-Type':'text/plain'});res.end('Not found');}
});
server.listen(port,'127.0.0.1',()=>console.log(`Read-only candidate preview: http://127.0.0.1:${port}/`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>process.exit(0)));
