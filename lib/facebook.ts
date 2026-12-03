// Fetches the latest posts from the Le Gloss Facebook page at build time.
// The site is a static export, so this runs during `next build`; the GitHub
// Pages workflow rebuilds on a schedule to keep the feed fresh.
// Without FACEBOOK_PAGE_ID / FACEBOOK_PAGE_ACCESS_TOKEN, or if the request
// fails, it falls back to the hand-copied snapshot in ./latest-posts.

import { MANUAL_POSTS } from './latest-posts';

const FACEBOOK_API_VERSION = 'v21.0';

export interface FacebookPost {
  id: string;
  message?: string;
  full_picture?: string;
  created_time: string;
  permalink_url: string;
}

export async function getFacebookPosts(limit = 6): Promise<FacebookPost[]> {
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const accessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!pageId || !accessToken) {
    console.warn('Facebook credentials not configured — using manual snapshot');
    return MANUAL_POSTS.slice(0, limit);
  }

  const params = new URLSearchParams({
    fields: 'full_picture,message,created_time,permalink_url',
    limit: '25',
    access_token: accessToken,
  });

  try {
    const response = await fetch(
      `https://graph.facebook.com/${FACEBOOK_API_VERSION}/${pageId}/posts?${params.toString()}`
    );
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      console.warn('Facebook posts fetch failed, using manual snapshot:', response.status, body?.error?.message);
      return MANUAL_POSTS.slice(0, limit);
    }
    const data = (await response.json()) as { data?: FacebookPost[] };
    return (data.data || []).filter((post) => post.full_picture).slice(0, limit);
  } catch (error) {
    console.warn('Facebook posts fetch skipped, using manual snapshot:', error);
    return MANUAL_POSTS.slice(0, limit);
  }
}
