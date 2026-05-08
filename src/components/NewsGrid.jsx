import { motion } from 'framer-motion';
import NewsCard from './NewsCard.jsx';

// Skeleton card
function SkeletonCard() {
  return (
    <div className="glass-card overflow-hidden">
      <div className="skeleton h-44 w-full" />
      <div className="p-4 space-y-2">
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-4/5" />
        <div className="skeleton h-3 w-2/3 mt-2" />
      </div>
    </div>
  );
}

export default function NewsGrid({ articles, loading, error, onRetry, hasMore, onLoadMore }) {
  if (error) {
    return (
      <div className="glass-card p-10 text-center space-y-3">
        <p className="text-4xl">⚠️</p>
        <p className="font-semibold text-slate-700 dark:text-slate-200">Failed to load news</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{error}</p>
        <button onClick={onRetry} className="btn-primary mx-auto">
          Try Again
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (!articles?.length) {
    return (
      <div className="glass-card p-10 text-center">
        <p className="text-4xl mb-3">📭</p>
        <p className="font-semibold text-slate-700 dark:text-slate-200">No articles found</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Try a different search term</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {articles.map((article, i) => (
          <NewsCard key={article.url || i} article={article} index={i} />
        ))}
      </div>

      {hasMore && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center"
        >
          <button onClick={onLoadMore} className="btn-secondary px-6">
            Load More Articles
          </button>
        </motion.div>
      )}
    </div>
  );
}
