import http from 'node:http';
import { stat, realpath } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = await realpath(path.dirname(fileURLToPath(import.meta.url)));
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.ico':  'image/x-icon'
};
const ROOT_FILES = new Set(['index.html', 'style.css', 'favicon.svg', 'manifest.json']);
const PUBLIC_DIRS = new Set(['js', 'icons']);

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-src 'none'"
].join('; ');

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Security-Policy', CSP);

  const reply = (status, text) => {
    if (res.headersSent) return res.end();
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(text);
  };

  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    return reply(405, 'Method not allowed');
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return reply(400, 'Invalid URL');
  }

  if (pathname.includes('\0') || pathname.includes('\\')) {
    return reply(400, 'Invalid path');
  }

  const rel = pathname === '/' ? 'index.html' : pathname.slice(1);
  const parts = rel.split('/');
  if (parts.some(p => p.startsWith('.')) || (!ROOT_FILES.has(rel) && !PUBLIC_DIRS.has(parts[0]))) {
    return reply(404, 'Not found');
  }

  const ext = path.extname(rel).toLowerCase();
  if (!MIME[ext]) return reply(404, 'Not found');

  try {
    const actual = await realpath(path.resolve(rootDir, rel));
    if (!actual.startsWith(rootDir + path.sep)) return reply(403, 'Forbidden');

    const info = await stat(actual);
    if (!info.isFile()) return reply(404, 'Not found');

    res.writeHead(200, {
      'Content-Type': MIME[ext],
      'Content-Length': info.size,
      'Cache-Control': 'no-cache'
    });
    if (req.method === 'HEAD') return res.end();

    const stream = createReadStream(actual);
    stream.on('error', () => reply(500, 'Read error'));
    stream.pipe(res);
  } catch {
    reply(404, 'Not found');
  }
});

const args = process.argv.slice(2);
const port = Number(args.find(v => /^\d+$/.test(v)) || process.env.PORT || 8084);
const host = args.includes('--lan') ? '0.0.0.0' : (process.env.HOST || '127.0.0.1');

server.listen(port, host, () => {
  console.log(`Sonata running at http://${host === '0.0.0.0' ? 'localhost' : host}:${port}${host === '0.0.0.0' ? ' (LAN enabled)' : ''}`);
});

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => server.close(() => process.exit(0)));
}
