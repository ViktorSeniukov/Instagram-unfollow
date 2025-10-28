import { postJson } from './apiClient.js';

export function fetchProfile({ sessionId, csrfToken }) {
  return postJson('/api/session/profile', {
    sessionid: sessionId,
    csrftoken: csrfToken || undefined
  });
}

export function fetchFollowing({ sessionId, csrfToken, userId, maxId }) {
  return postJson('/api/following', {
    sessionid: sessionId,
    csrftoken: csrfToken || undefined,
    userId,
    maxId: maxId || undefined
  });
}

export function unfollowAccount({ sessionId, csrfToken, targetId }) {
  return postJson('/api/unfollow', {
    sessionid: sessionId,
    csrftoken: csrfToken,
    targetId
  });
}
