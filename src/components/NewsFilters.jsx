import { Search, SortAsc, SortDesc, RefreshCw, X } from 'lucide-react';

export default function NewsFilters({ query, onSearch, sortBy, onSortChange, onRefresh, loading }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Search articles…"
          value={query}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-9 pr-8 py-2.5 rounded-xl text-sm
            bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10
            text-slate-900 dark:text-slate-100 placeholder-slate-400
            focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-400
            transition-all duration-200"
        />
        {query && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2">
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="px-3 py-2.5 rounded-xl text-sm border
            bg-white dark:bg-white/5 border-slate-200 dark:border-white/10
            text-slate-700 dark:text-slate-200
            focus:outline-none focus:ring-2 focus:ring-brand-500/40
            transition-all duration-200"
        >
          <option value="date">Sort by Date</option>
          <option value="source">Sort by Source</option>
        </select>

        <button
          onClick={onRefresh}
          disabled={loading}
          className="btn-secondary py-2.5"
          title="Refresh news"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>
    </div>
  );
}
