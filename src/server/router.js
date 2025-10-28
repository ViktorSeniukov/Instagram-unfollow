import { handleInstagramRequest } from './routes/instagram.js';
import { serveStaticFile } from './utils/static.js';

export async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname.startsWith('/api/')) {
    await handleInstagramRequest(req, res, url);
    return;
  }

  await serveStaticFile(res, url.pathname);
}
