import fs from 'fs';
import path from 'path';
import { DIST_DIR, PUBLIC_DIR, STATIC_MIME_TYPES } from '../config.js';

const STATIC_DIRECTORIES = [DIST_DIR, PUBLIC_DIR];

export async function serveStaticFile(res, pathname) {
  const safeSuffix = pathname === '/' ? '/index.html' : pathname;

  for (const baseDir of STATIC_DIRECTORIES) {
    if (!baseDir) {
      continue;
    }

    const filePath = path.join(baseDir, decodeURIComponent(safeSuffix));

    if (!filePath.startsWith(baseDir)) {
      continue;
    }

    const exists = await fs.promises
      .stat(filePath)
      .then((stats) => stats.isFile())
      .catch(() => false);

    if (!exists) {
      continue;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = STATIC_MIME_TYPES[ext] || STATIC_MIME_TYPES.default;
    const data = await fs.promises.readFile(filePath);

    res.writeHead(200, {
      'Content-Type': contentType
    });
    res.end(data);
    return true;
  }

  for (const baseDir of STATIC_DIRECTORIES) {
    if (!baseDir) {
      continue;
    }

    const indexPath = path.join(baseDir, 'index.html');
    const exists = await fs.promises
      .stat(indexPath)
      .then((stats) => stats.isFile())
      .catch(() => false);

    if (!exists) {
      continue;
    }

    const html = await fs.promises.readFile(indexPath);
    res.writeHead(200, {
      'Content-Type': STATIC_MIME_TYPES.default
    });
    res.end(html);
    return true;
  }

  res.writeHead(404, {
    'Content-Type': STATIC_MIME_TYPES.default
  });
  res.end('Not Found');
  return false;
}
