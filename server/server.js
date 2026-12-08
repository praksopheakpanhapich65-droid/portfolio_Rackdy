import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const MESSAGES_FILE = path.join(__dirname, 'messages.json');
const PORT = Number(process.env.PORT) || 3001;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

async function saveContactMessage(entry) {
  let existing = [];
  try {
    const raw = await fs.promises.readFile(MESSAGES_FILE, 'utf8');
    existing = JSON.parse(raw);
    if (!Array.isArray(existing)) existing = [];
  } catch {
    existing = [];
  }
  existing.push(entry);
  await fs.promises.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

function serveStaticFile(req, res, filePath) {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      const fallback = path.join(DIST_DIR, 'index.html');
      fs.readFile(fallback, (htmlErr, content) => {
        if (htmlErr) {
          sendJson(res, 404, {
            error: 'Build output not found. Run "npm run build" before starting production server.',
          });
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(content);
      });
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const range = req.headers.range;

    if (range && ext === '.mp4') {
      const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
      const start = Number.parseInt(startStr, 10);
      const end = endStr ? Number.parseInt(endStr, 10) : stats.size - 1;

      if (Number.isNaN(start) || start >= stats.size || end >= stats.size || start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${stats.size}` });
        res.end();
        return;
      }

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stats.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Content-Length': stats.size,
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (req.method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      service: 'sy-rackdy-portfolio-node',
      node: process.version,
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (req.method === 'POST' && pathname === '/api/contact') {
    try {
      const body = await readJsonBody(req);
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim();
      const topic = String(body.topic || 'Project Inquiry').trim();
      const message = String(body.message || '').trim();

      if (!name || !email || !message) {
        sendJson(res, 400, { ok: false, error: 'Name, email, and message are required.' });
        return;
      }

      const record = {
        id: `msg_${Date.now()}`,
        name: name.slice(0, 120),
        email: email.slice(0, 160),
        topic: topic.slice(0, 120),
        message: message.slice(0, 2000),
        receivedAt: new Date().toISOString(),
      };

      await saveContactMessage(record);
      sendJson(res, 201, {
        ok: true,
        id: record.id,
        receivedAt: record.receivedAt,
        message: 'Inquiry saved via Node.js server.',
      });
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error.message || 'Unable to process request.' });
    }
    return;
  }

  const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  const targetFile = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);

  if (!targetFile.startsWith(DIST_DIR)) {
    sendJson(res, 403, { error: 'Forbidden' });
    return;
  }

  serveStaticFile(req, res, targetFile);
});

server.listen(PORT, () => {
  console.log(`Sy Rackdy Node.js server listening on http://localhost:${PORT}`);
});
