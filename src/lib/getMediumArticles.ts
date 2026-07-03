import type { Article } from './types';

const MEDIUM_RSS = 'https://medium.com/feed/@sheriwilson_78666';

// rss2json gives us clean JSON from Medium's RSS — no XML parser needed
const RSS2JSON = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MEDIUM_RSS)}`;

export async function getMediumArticles(limit = 6): Promise<Article[]> {
  try {
    const res = await fetch(RSS2JSON);
    if (!res.ok) throw new Error(`RSS fetch failed: ${res.status}`);

    const data = await res.json();

    if (data.status !== 'ok') {
      console.warn('Medium RSS returned non-ok status:', data.message);
      return [];
    }

    return data.items.slice(0, limit).map((item: any): Article => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      thumbnail: item.thumbnail || extractFirstImage(item.content),
      categories: item.categories ?? [],
    }));
  } catch (err) {
    console.error('Could not load Medium articles:', err);
    return [];
  }
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/gi, ' ').trim();
}

function extractFirstImage(html: string): string | undefined {
  const match = html.match(/<img[^>]+src="([^"]+)"/);
  return match?.[1];
}
