import { useState, useCallback, useEffect, useRef } from 'react';
import { fetchNews } from '../services/newsService.js';
import { debounce } from '../utils/debounce.js';

export function useNews() {
  const [articles, setArticles]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [query, setQuery]           = useState('');
  const [sortBy, setSortBy]         = useState('date'); // 'date' | 'source'
  const [displayCount, setDisplayCount] = useState(10);

  const load = useCallback(async (searchQuery = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNews(searchQuery);
      setArticles(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch news');
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search
  const debouncedLoad = useRef(debounce((q) => load(q), 500)).current;

  const handleSearch = useCallback((q) => {
    setQuery(q);
    setDisplayCount(10);
    if (q === '') {
      load('');
    } else {
      debouncedLoad(q);
    }
  }, [load, debouncedLoad]);

  const refresh = useCallback(() => {
    setDisplayCount(10);
    load(query);
  }, [load, query]);

  useEffect(() => {
    load('');
    return () => debouncedLoad.cancel();
  }, [load, debouncedLoad]);

  const sorted = [...articles].sort((a, b) => {
    if (sortBy === 'source') {
      return (a.source?.name || '').localeCompare(b.source?.name || '');
    }
    return new Date(b.publishedAt) - new Date(a.publishedAt);
  });

  const visible = sorted.slice(0, displayCount);
  const hasMore = sorted.length > displayCount;

  return {
    articles: visible,
    allArticles: articles,
    loading,
    error,
    query,
    sortBy,
    hasMore,
    setQuery: handleSearch,
    setSortBy,
    refresh,
    loadMore: () => setDisplayCount((n) => n + 10),
  };
}
