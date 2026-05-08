import { motion } from 'framer-motion';
import { RefreshCw, AlertTriangle, Satellite, TrendingUp } from 'lucide-react';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useISSContext } from '../context/ISSContext.jsx';
import ISSMap from '../components/ISSMap.jsx';
import ISSStats from '../components/ISSStats.jsx';
import ISSSpeedChart from '../charts/ISSSpeedChart.jsx';

// Skeleton for the map
function MapSkeleton() {
  return (
    <div className="skeleton w-full h-72 sm:h-96 rounded-2xl" />
  );
}

export default function ISSPage() {
  const { position, positions, speedHistory, astronauts, loading, error, lastUpdated, refresh } =
    useISSContext();

  useEffect(() => {
    if (error) toast.error(error, { id: 'iss-error' });
  }, [error]);

  useEffect(() => {
    if (lastUpdated && positions.length > 1) {
      toast.success('ISS position updated', { id: 'iss-update', duration: 1500 });
    }
  }, [lastUpdated]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center gap-2"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Satellite className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-brand-400">
              Mission Control Dashboard
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Real-Time ISS &amp; News Intelligence
            </h1>
          </div>
        </div>
      </motion.div>

      {/* Error banner */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-4 flex items-center gap-3 border-l-4 border-amber-500"
        >
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
          <p className="text-sm text-amber-700 dark:text-amber-400 flex-1">{error}</p>
          <button onClick={refresh} className="btn-secondary py-1.5 text-xs">
            <RefreshCw className="w-3.5 h-3.5" /> Retry
          </button>
        </motion.div>
      )}

      {/* ISS Stats */}
      <ISSStats
        position={position}
        speedHistory={speedHistory}
        astronauts={astronauts}
        positions={positions}
        lastUpdated={lastUpdated}
        loading={loading}
        refresh={refresh}
      />

      {/* Map + Speed Chart side by side on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Map – takes 2 cols */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-3 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Satellite className="w-4 h-4 text-brand-500" />
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">ISS Live Position</h2>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs text-emerald-500 font-medium">Live tracking</span>
            </div>
          </div>

          {loading && !position
            ? <MapSkeleton />
            : <ISSMap position={position} positions={positions} />
          }
        </motion.div>

        {/* Speed Chart – 1 col */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">ISS Speed Trend</h2>
          </div>
          <ISSSpeedChart data={speedHistory} />
          <p className="text-center text-xs text-slate-400 mt-3">
            Last {speedHistory.length} readings · Updates every 15s
          </p>
        </motion.div>
      </div>
    </div>
  );
}
