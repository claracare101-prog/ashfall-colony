// Serve only the shipped static game. Run: node serve.ts [--port 8080]
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const gameRoot = fileURLToPath(new URL('./game/', import.meta.url));
const portArgument = process.argv.indexOf('--port');
const port = portArgument < 0 ? 8080 : Number(process.argv[portArgument + 1]);
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };
createServer((request, response) => {
  try {
    const url = new URL(request.url || '/', 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const file = resolve(gameRoot, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(resolve(gameRoot) + sep)) { response.writeHead(403).end(); return; }
    const stat = statSync(file);
    if (!stat.isFile()) { response.writeHead(404).end(); return; }
    response.writeHead(200, { 'content-type': `${mime[extname(file)] || 'application/octet-stream'}; charset=utf-8`, 'cache-control': 'no-store' });
    createReadStream(file).pipe(response);
  } catch { response.writeHead(404).end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Ashfall Colony: http://localhost:${port}`));
