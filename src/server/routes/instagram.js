import { fetchCurrentUser, fetchFollowing, unfollowUser } from '../services/instagramClient.js';
import { readJsonBody } from '../utils/body.js';
import { getCorsHeaders, sendJson } from '../utils/response.js';

function requireStringField(value, name) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`${name} is required`);
  }
  return value.trim();
}

export async function handleInstagramRequest(req, res, url) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, getCorsHeaders());
    res.end();
    return;
  }

  const body = await readJsonBody(req).catch((error) => {
    console.warn('Failed to parse request body:', error);
    return null;
  });

  if (!body) {
    sendJson(res, 400, { error: 'Invalid JSON body' });
    return;
  }

  try {
    if (url.pathname === '/api/session/profile') {
      await handleProfile(res, body);
    } else if (url.pathname === '/api/following') {
      await handleFollowing(res, body);
    } else if (url.pathname === '/api/unfollow') {
      await handleUnfollow(res, body);
    } else {
      sendJson(res, 404, { error: 'Not found' });
    }
  } catch (error) {
    console.error('API error:', error);
    sendJson(res, 500, { error: error.message || 'Unexpected error' });
  }
}

async function handleProfile(res, body) {
  const sessionid = requireStringField(body.sessionid, 'Session ID');
  const csrftoken = typeof body.csrftoken === 'string' ? body.csrftoken.trim() : '';

  const user = await fetchCurrentUser({ sessionid, csrftoken });
  sendJson(res, 200, { user });
}

async function handleFollowing(res, body) {
  const sessionid = requireStringField(body.sessionid, 'Session ID');
  const userId = requireStringField(body.userId, 'userId');
  const csrftoken = typeof body.csrftoken === 'string' ? body.csrftoken.trim() : '';
  const maxId = typeof body.maxId === 'string' ? body.maxId.trim() : '';

  const payload = await fetchFollowing({ sessionid, csrftoken, userId, maxId });
  sendJson(res, 200, payload);
}

async function handleUnfollow(res, body) {
  const sessionid = requireStringField(body.sessionid, 'Session ID');
  const csrftoken = requireStringField(body.csrftoken, 'CSRF token');
  const targetId = requireStringField(body.targetId, 'targetId');

  const result = await unfollowUser({ sessionid, csrftoken, targetId });
  sendJson(res, 200, result);
}
