import { motion } from 'framer-motion';
import { MapPin, Gauge, Navigation, ListOrdered, Users, RefreshCw, Clock } from 'lucide-react';

function StatCard({ icon: Icon, label, value, sub, color = 'brand', delay = 0 }) {
  const colors = {
    brand:   'from-brand-500 to-violet-600',
    cyan:    'from-cyan-500 to-blue-600',
    emerald: 'from-emerald-500 to-teal-600',
    orange:  'from-orange-500 to-amber-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="stat-card"
    >
      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${colors[color]} flex items-center justify-center mb-2`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <p className="stat-label">{label}</p>
      <p className="stat-value text-xl">{value ?? '—'}</p>
      {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
    </motion.div>
  );
}

function NearestLocation(lat, lng) {
  if (Math.abs(lat) > 60) return 'Polar region';
  if (Math.abs(lat) < 10 && lng > 60 && lng < 140) return 'Indian / Pacific Ocean';
  if (lat > 35 && lat < 70 && lng > -10 && lng < 40) return 'Europe';
  if (lat > 15 && lat < 35 && lng > 60 && lng < 100) return 'South Asia';
  if (lat > -35 && lat < 35 && lng > -20 && lng < 55) return 'Africa';
  if (lat > 10 && lat < 75 && lng > -170 && lng < -50) return 'North America';
  if (lat > -60 && lat < 15 && lng > -85 && lng < -30) return 'South America';
  if (lat > -50 && lat < 0 && lng > 110 && lng < 180) return 'Australia / Oceania';
  return 'Over ocean / remote area';
}

export default function ISSStats({ position, speedHistory, astronauts, positions, lastUpdated, loading, refresh }) {
  const latestSpeed = speedHistory?.length
    ? speedHistory[speedHistory.length - 1].speed
    : null;

  const nearest = position ? NearestLocation(position.lat, position.lng) : null;

  return (
    <div className="space-y-4">
      {/* Top row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={MapPin}
          label="Latitude / Longitude"
          value={position ? `${position.lat.toFixed(3)}°, ${position.lng.toFixed(3)}°` : '—'}
          color="brand"
          delay={0}
        />
        <StatCard
          icon={Gauge}
          label="Speed"
          value={latestSpeed ? `${latestSpeed.toFixed(0)} km/h` : '~27,600 km/h'}
          color="cyan"
          delay={0.05}
        />
        <StatCard
          icon={Navigation}
          label="Nearest Region"
          value={nearest ?? '—'}
          color="emerald"
          delay={0.1}
        />
        <StatCard
          icon={ListOrdered}
          label="Tracked Positions"
          value={positions?.length ?? 0}
          sub="last 15 recorded"
          color="orange"
          delay={0.15}
        />
      </div>

      {/* Astronauts */}
      {astronauts?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4"
        >
          <div className="flex flex-col mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-500" />
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Total number of people: {astronauts.length}
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">List of names (with spacecraft):</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {astronauts.map((a) => (
              <div key={a.name} className="badge-purple">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span>{a.name}</span>
                <span className="text-purple-400 font-normal">· {a.craft}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Last updated + refresh */}
      <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
        <Clock className="w-3.5 h-3.5" />
        {lastUpdated
          ? <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
          : <span>Auto-refreshes every 15 seconds</span>
        }
        <button
          onClick={refresh}
          disabled={loading}
          className="ml-auto btn-ghost text-xs py-1"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>
    </div>
  );
}
