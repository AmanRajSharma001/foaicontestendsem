import { motion } from 'framer-motion';
import { ExternalLink, Calendar, User, Globe } from 'lucide-react';

function formatDate(str) {
  if (!str) return '';
  try {
    return new Date(str).toLocaleDateString(undefined, {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  } catch {
    return str;
  }
}

export default function NewsCard({ article, index }) {
  const {
    title,
    description,
    urlToImage,
    url,
    source,
    author,
    publishedAt,
  } = article;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      className="glass-card overflow-hidden flex flex-col group"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-slate-200 dark:bg-slate-800 flex-shrink-0">
        {urlToImage ? (
          <img
            src={urlToImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl opacity-30">📰</div>
        )}
        {/* Source badge */}
        {source?.name && (
          <span className="absolute top-2 left-2 badge-blue text-xs backdrop-blur-sm">
            <Globe className="w-2.5 h-2.5" />
            {source.name}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {title}
        </h3>

        {description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {description}
          </p>
        )}

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 dark:text-slate-500 mt-auto pt-2 border-t border-slate-100 dark:border-white/5">
          {author && (
            <span className="flex items-center gap-1 truncate max-w-[120px]">
              <User className="w-3 h-3 flex-shrink-0" />
              {author.split(',')[0]}
            </span>
          )}
          {publishedAt && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(publishedAt)}
            </span>
          )}

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto btn-primary py-1.5 px-3 text-xs"
          >
            Read More
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
