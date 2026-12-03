// Fetches the Le Gloss Facebook page feed at build time.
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

export interface FacebookVideo {
  id: string;
  source?: string;
  picture?: string;
  description?: string;
  created_time: string;
  permalink_url: string;
  title?: string;
}

export type KnowledgeCategory = 'wellness' | 'face' | 'skinbooster' | 'machine';

export interface FacebookKnowledgePost extends FacebookPost {
  message: string;
  category: KnowledgeCategory;
}

// Same hashtags as The Gloss Clinic pages.
export const KNOWLEDGE_HASHTAGS: Record<KnowledgeCategory, string> = {
  wellness: '#เกร็ดความรู้wellness',
  face: '#เกร็ดความรู้ปรับรูปหน้า',
  skinbooster: '#เกร็ดความรู้skinbooster',
  machine: '#เกร็ดความรู้machine',
};

const REVIEW_HASHTAGS = ['#รีวิวจากลูกค้าจริง', '#รีวิวลูกค้าจริง'];

function hasExactHashtag(message: string, hashtag: string): boolean {
  const hashtags: string[] = message.match(/#[^\s#]+/g) ?? [];
  const lower = hashtag.toLowerCase();
  return hashtags.some((h) => h.toLowerCase() === lower);
}

// The secret may hold either a Page token or a long-lived User token of a page
// admin. Reading page posts needs a Page token, so exchange a User token for
// the page's token; if the exchange fails, use the token as given.
async function resolvePageToken(pageId: string, token: string): Promise<string> {
  const params = new URLSearchParams({ fields: 'access_token', access_token: token });
  const response = await fetch(`https://graph.facebook.com/${FACEBOOK_API_VERSION}/${pageId}?${params.toString()}`);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    console.warn('Facebook token exchange failed, using token as given:', response.status, body?.error?.message);
    return token;
  }
  const data = (await response.json()) as { access_token?: string };
  // Never log token values — only which kind is used.
  console.log(data.access_token ? 'Facebook: exchanged token for page token' : 'Facebook: using token as page token');
  return data.access_token || token;
}

let pageAuth: Promise<{ pageId: string; token: string } | null> | undefined;

/** Page ID + page token from the env, resolved once per build. */
function getPageAuth(): Promise<{ pageId: string; token: string } | null> {
  pageAuth ??= (async () => {
    // Trim: a secret pasted with a trailing newline/space is a "Malformed access token".
    const pageId = process.env.FACEBOOK_PAGE_ID?.trim();
    const accessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN?.trim();
    if (!pageId || !accessToken) return null;
    return { pageId, token: await resolvePageToken(pageId, accessToken) };
  })();
  return pageAuth;
}

async function fetchFeed(): Promise<FacebookPost[]> {
  try {
    const auth = await getPageAuth();
    if (!auth) {
      console.warn('Facebook credentials not configured — using manual snapshot');
      return MANUAL_POSTS;
    }
    const { pageId } = auth;
    const params = new URLSearchParams({
      fields: 'full_picture,message,created_time,permalink_url',
      limit: '100',
      access_token: auth.token,
    });
    const response = await fetch(
      `https://graph.facebook.com/${FACEBOOK_API_VERSION}/${pageId}/posts?${params.toString()}`
    );
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      console.warn('Facebook posts fetch failed, using manual snapshot:', response.status, body?.error?.message);
      return MANUAL_POSTS;
    }
    const data = (await response.json()) as { data?: FacebookPost[] };
    console.log(`Facebook: fetched ${data.data?.length ?? 0} live posts`);
    return data.data || [];
  } catch (error) {
    console.warn('Facebook posts fetch skipped, using manual snapshot:', error);
    return MANUAL_POSTS;
  }
}

let feed: Promise<FacebookPost[]> | undefined;

/** The page feed, fetched once per build and shared by every section. */
function getFacebookFeed(): Promise<FacebookPost[]> {
  feed ??= fetchFeed();
  return feed;
}

/** Latest posts with a photo, for the "ผลงานที่ผ่านมา" gallery. */
export async function getFacebookPosts(limit = 60): Promise<FacebookPost[]> {
  return (await getFacebookFeed()).filter((post) => post.full_picture).slice(0, limit);
}

/** Posts tagged #รีวิวจากลูกค้าจริง (or #รีวิวลูกค้าจริง). */
export async function getFacebookReviewPosts(limit = 60): Promise<FacebookPost[]> {
  return (await getFacebookFeed())
    .filter((post) => post.message && REVIEW_HASHTAGS.some((tag) => hasExactHashtag(post.message!, tag)))
    .slice(0, limit);
}

export async function getFacebookKnowledgePosts(limit = 60): Promise<FacebookKnowledgePost[]> {
  const posts: FacebookKnowledgePost[] = [];
  for (const post of await getFacebookFeed()) {
    if (!post.message) continue;
    const entry = (Object.entries(KNOWLEDGE_HASHTAGS) as [KnowledgeCategory, string][]).find(([, tag]) =>
      hasExactHashtag(post.message!, tag)
    );
    if (entry) posts.push({ ...post, message: post.message, category: entry[0] });
  }
  return posts.slice(0, limit);
}

export interface FacebookPageReview {
  created_time: string;
  review_text: string;
  reviewer?: string;
}

/**
 * Recommendations left on the Facebook page ("แนะนำ" reviews).
 * Needs a token with pages_read_user_content; without it this logs the API
 * error and returns [] so the static testimonials are shown instead.
 */
export async function getFacebookPageReviews(limit = 12): Promise<FacebookPageReview[]> {
  try {
    const auth = await getPageAuth();
    if (!auth) return [];
    const params = new URLSearchParams({
      fields: 'created_time,recommendation_type,review_text,reviewer{name}',
      limit: '50',
      access_token: auth.token,
    });
    const response = await fetch(
      `https://graph.facebook.com/${FACEBOOK_API_VERSION}/${auth.pageId}/ratings?${params.toString()}`
    );
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      console.warn('Facebook page reviews fetch failed:', response.status, body?.error?.message);
      return [];
    }
    const data = (await response.json()) as {
      data?: { created_time: string; recommendation_type?: string; review_text?: string; reviewer?: { name?: string } }[];
    };
    const reviews = (data.data || [])
      .filter((r) => r.recommendation_type !== 'negative' && r.review_text?.trim())
      .slice(0, limit)
      .map((r) => ({ created_time: r.created_time, review_text: r.review_text!.trim(), reviewer: r.reviewer?.name }));
    console.log(`Facebook: fetched ${reviews.length} page reviews`);
    return reviews;
  } catch (error) {
    console.warn('Facebook page reviews fetch skipped:', error);
    return [];
  }
}

/** Latest page videos for the hero slider (same as The Gloss Clinic). */
export async function getFacebookVideos(limit = 5): Promise<FacebookVideo[]> {
  try {
    const auth = await getPageAuth();
    if (!auth) return [];
    const params = new URLSearchParams({
      fields: 'id,source,picture,description,created_time,permalink_url,title',
      limit: String(limit),
      access_token: auth.token,
    });
    const response = await fetch(
      `https://graph.facebook.com/${FACEBOOK_API_VERSION}/${auth.pageId}/videos?${params.toString()}`
    );
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      console.warn('Facebook videos fetch failed:', response.status, body?.error?.message);
      return [];
    }
    const data = (await response.json()) as { data?: FacebookVideo[] };
    const videos = (data.data || []).filter((v) => v.source);
    console.log(`Facebook: fetched ${videos.length} videos`);
    return videos;
  } catch (error) {
    console.warn('Facebook videos fetch skipped:', error);
    return [];
  }
}
