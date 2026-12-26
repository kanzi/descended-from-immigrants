import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const content = await readFile(new URL('./site/index.html',import.meta.url));
createServer((req,res)=>{if(req.method!=='GET'||!['/','/index.html'].includes(req.url)){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(content);}).listen(8080,'127.0.0.1',()=>console.log('Draft preview: http://127.0.0.1:8080'));
