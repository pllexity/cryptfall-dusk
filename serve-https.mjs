#!/usr/bin/env node
/**
 * CRYPTFALL: DUSK — Zero-Dependency Local HTTPS Server
 * Generates a local self-signed TLS certificate (via openssl) on first run
 * and serves the game at https://localhost:8443 so WebGL2, Pointer Lock,
 * Web Audio, and Bluetooth PS5 DualSense Gamepad API run in a secure HTTPS context.
 */
import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8443);
const HOST = process.env.HOST || '127.0.0.1';
const CERT_DIR = path.join(__dirname, 'certs');
const KEY_PATH = path.join(CERT_DIR, 'localhost.key');
const CRT_PATH = path.join(CERT_DIR, 'localhost.crt');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.mjs':  'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.ico':  'image/x-icon'
};

function ensureCert() {
  if (fs.existsSync(KEY_PATH) && fs.existsSync(CRT_PATH)) return;
  fs.mkdirSync(CERT_DIR, { recursive: true });
  console.log('Generating self-signed localhost TLS certificate...');
  execFileSync('openssl', [
    'req', '-x509', '-newkey', 'rsa:2048', '-sha256', '-days', '365', '-nodes',
    '-keyout', KEY_PATH, '-out', CRT_PATH,
    '-subj', '/CN=localhost',
    '-addext', 'subjectAltName=DNS:localhost,IP:127.0.0.1'
  ], { stdio: 'inherit' });
}

ensureCert();

const server = https.createServer({
  key: fs.readFileSync(KEY_PATH),
  cert: fs.readFileSync(CRT_PATH)
}, (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const fullPath = path.resolve(__dirname, rel);
  if (!fullPath.startsWith(__dirname) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
    return;
  }
  const ext = path.extname(fullPath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Embedder-Policy': 'require-corp'
  });
  fs.createReadStream(fullPath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`\n  CRYPTFALL: DUSK running over HTTPS:`);
  console.log(`  -> https://localhost:${PORT}/`);
  console.log(`  (First visit: click Advanced -> Proceed to localhost for the local self-signed cert)\n`);
});
