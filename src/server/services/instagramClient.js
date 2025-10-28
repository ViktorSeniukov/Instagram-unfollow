import { DEFAULT_HEADERS } from '../config.js';
import { safeReadBody } from '../utils/body.js';

function buildHeaders({ sessionid, csrftoken }) {
  const headers = { ...DEFAULT_HEADERS };
  const cookies = [];

  if (sessionid) {
    cookies.push(`sessionid=${sessionid}`);
  }
  if (csrftoken) {
    cookies.push(`csrftoken=${csrftoken}`);
    headers['X-CSRFToken'] = csrftoken;
  }

  if (cookies.length > 0) {
    headers.Cookie = cookies.join('; ');
  }

  return headers;
}

export async function fetchCurrentUser({ sessionid, csrftoken }) {
  const response = await fetch('https://i.instagram.com/api/v1/accounts/current_user/', {
    headers: buildHeaders({ sessionid, csrftoken })
  });

  if (!response.ok) {
    const text = await safeReadBody(response);
    throw new Error(`Instagram profile request failed (${response.status}): ${text}`);
  }

  const data = await response.json();
  const user = {
    id: data.pk || data.user?.pk,
    username: data.username || data.user?.username,
    fullName: data.full_name || data.user?.full_name,
    profilePic: data.profile_pic_url || data.user?.profile_pic_url
  };

  if (!user.id) {
    throw new Error('Unable to resolve current user id. Check provided token.');
  }

  return user;
}

export async function fetchFollowing({ sessionid, csrftoken, userId, maxId }) {
  const apiUrl = new URL(`https://i.instagram.com/api/v1/friendships/${userId}/following/`);
  apiUrl.searchParams.set('count', '50');
  if (maxId) {
    apiUrl.searchParams.set('max_id', maxId);
  }

  const response = await fetch(apiUrl.toString(), {
    headers: buildHeaders({ sessionid, csrftoken })
  });

  if (!response.ok) {
    const text = await safeReadBody(response);
    throw new Error(`Instagram following request failed (${response.status}): ${text}`);
  }

  const data = await response.json();
  const users = Array.isArray(data.users)
    ? data.users.map((item) => ({
        id: item.pk,
        username: item.username,
        fullName: item.full_name,
        profilePic: item.profile_pic_url,
        isPrivate: item.is_private,
        isVerified: item.is_verified
      }))
    : [];

  return {
    users,
    nextMaxId: data.next_max_id || null,
    hasMore: Boolean(data.next_max_id)
  };
}

export async function unfollowUser({ sessionid, csrftoken, targetId }) {
  const response = await fetch(
    `https://www.instagram.com/api/v1/web/friendships/${targetId}/unfollow/`,
    {
      method: 'POST',
      headers: {
        ...buildHeaders({ sessionid, csrftoken }),
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: ''
    }
  );

  if (!response.ok) {
    const text = await safeReadBody(response);
    throw new Error(`Instagram unfollow request failed (${response.status}): ${text}`);
  }

  const data = await response.json().catch(() => ({}));
  return { success: data.status === 'ok' || response.status === 200 };
}
