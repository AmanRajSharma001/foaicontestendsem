import axios from 'axios';
import { getCacheItem, setCacheItem } from '../utils/localCache.js';

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const NEWS_CACHE_KEY = 'news_cache';

const client = axios.create({
  timeout: 10_000,
  headers: { Accept: 'application/json' },
});

/**
 * Fetch news from the fallback API (Spaceflight News API)
 * It handles pagination/formatting to match our frontend expectations.
 */
async function fetchFallbackNews(query = '') {
  // Spaceflight News API is HTTPS, works everywhere, no key needed.
  let url = 'https://api.spaceflightnewsapi.net/v4/articles';
  const params = { limit: 30 };
  
  if (query && query.trim()) {
    params.search = query.trim();
  }
  
  const { data } = await client.get(url, { params });
  
  // Map it to NewsAPI format
  return (data.results || []).map((article) => ({
    title: article.title,
    description: article.summary,
    urlToImage: article.image_url,
    url: article.url,
    source: { name: article.news_site },
    author: 'Spaceflight News',
    publishedAt: article.published_at,
  }));
}

/**
 * Fetch top headlines from NewsAPI with automatic fallback logic.
 * Falls back to cached data (15 min TTL) if both requests fail.
 */
export async function fetchNews(query = '') {
  if (!query) {
    const cached = getCacheItem(NEWS_CACHE_KEY);
    if (cached) return cached;
  }

  let articles = [];

  try {
    // 1. Try Primary NewsAPI (Fails on Vercel with 426)
    if (!NEWS_API_KEY) throw new Error('Missing NEWS_API_KEY');

    const params = { apiKey: NEWS_API_KEY, pageSize: 30, language: 'en' };
    let url = query && query.trim() 
      ? 'https://newsapi.org/v2/everything' 
      : 'https://newsapi.org/v2/top-headlines';
    
    if (query && query.trim()) {
      params.q = query.trim();
      params.sortBy = 'publishedAt';
    } else {
      params.category = 'technology';
      params.country = 'us';
    }

    const { data } = await client.get(url, { params });
    articles = (data.articles || []).filter(a => a.title && a.title !== '[Removed]');
    
  } catch (err) {
    console.warn('NewsAPI failed (possibly 426 on Vercel). Switching to fallback API.', err.message);
    
    try {
      // 2. Try Fallback API
      articles = await fetchFallbackNews(query);
    } catch (fallbackErr) {
      console.error('Fallback API also failed:', fallbackErr);
      throw new Error('Unable to fetch news from provider. Switching to backup news source failed.');
    }
  }

  if (!query && articles.length > 0) {
    setCacheItem(NEWS_CACHE_KEY, articles);
  }

  return articles;
}
