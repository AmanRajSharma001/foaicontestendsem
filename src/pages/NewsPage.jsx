import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Newspaper, BarChart2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsContext } from '../context/NewsContext.jsx';
import NewsGrid from '../components/NewsGrid.jsx';
import NewsFilters from '../components/NewsFilters.jsx';
import NewsDistributionChart from '../charts/NewsDistributionChart.jsx';

export default function NewsPage() {
  const {
    articles,
    allArticles,
    loading,
    error,
    query,
    sortBy,
    hasMore,
    setQuery,
    setSortBy,
    refresh,
    loadMore,
  } = useNewsContext();

  const [sourceFilter, setSourceFilter] = useState('');

  useEffect(() => {
    if (error) toast.error(error, { id: 'news-error' });
  }, [error]);

  // Handle chart click to filter by source
  const handleSourceFilter = (sourceName) => {
    setSourceFilter((prev) => (prev === sourceName ? '' : sourceName));
    toast(`Filtering by: ${sourceName}`, { icon: '📰' });
  };

  const displayedArticles = sourceFilter
    ? articles.filter((a) => a.source?.name === sourceFilter)
    : articles;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center gap-2"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Newspaper className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-500 dark:text-cyan-400">
              Breaking News
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              News Intelligence
            </h1>
          </div>
        </div>

        {sourceFilter && (
          <button
            onClick={() => setSourceFilter('')}
            className="sm:ml-auto btn-ghost text-xs text-rose-500 border border-rose-200 dark:border-rose-800"
          >
            Clear filter: {sourceFilter} ×
          </button>
        )}
      </motion.div>

      {/* Filters */}
      <NewsFilters
        query={query}
        onSearch={setQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onRefresh={refresh}
        loading={loading}
      />

      {/* Chart + Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Distribution chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 xl:col-span-1"
        >
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 className="w-4 h-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">By Source</h2>
          </div>
          <NewsDistributionChart articles={allArticles} onFilterSource={handleSourceFilter} />
          <p className="text-center text-xs text-slate-400 mt-2">Click a slice to filter</p>
        </motion.div>

        {/* News grid */}
        <div className="xl:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {loading ? 'Loading…' : `${displayedArticles.length} article${displayedArticles.length !== 1 ? 's' : ''}`}
              {sourceFilter ? ` from ${sourceFilter}` : ''}
            </p>
          </div>
          <NewsGrid
            articles={displayedArticles}
            loading={loading}
            error={error}
            onRetry={refresh}
            hasMore={hasMore && !sourceFilter}
            onLoadMore={loadMore}
          />
        </div>
      </div>
    </div>
  );
}
