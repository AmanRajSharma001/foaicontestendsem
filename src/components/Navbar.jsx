import { motion } from 'framer-motion';
import { Sun, Moon, Satellite, Newspaper, Bot, Activity } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';

const NAV_LINKS = [
  { to: '/',       label: 'ISS Tracker', Icon: Satellite },
  { to: '/news',   label: 'News',        Icon: Newspaper },
];

export default function Navbar() {
  const { isDark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Blur bar */}
      <div className="relative border-b border-white/20 dark:border-white/10 backdrop-blur-xl bg-white/70 dark:bg-[#0b0c1a]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2.5 mr-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-500 to-violet-600 shadow-lg shadow-brand-500/40"
            >
              <Satellite className="w-4 h-4 text-white" />
            </motion.div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-brand-400 leading-none">
                Mission Control
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                ISS Dashboard
              </p>
            </div>
          </NavLink>

          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {NAV_LINKS.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Live indicator */}
          <div className="flex items-center gap-1.5 ml-auto">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hidden sm:block">
              LIVE
            </span>
          </div>

          {/* Status */}
          <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Activity className="w-3.5 h-3.5" />
            <span>ISS Tracking Active</span>
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="ml-2 w-9 h-9 rounded-xl flex items-center justify-center
              bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20
              text-slate-600 dark:text-slate-300 transition-all duration-200"
            aria-label="Toggle theme"
          >
            {isDark
              ? <Sun className="w-4 h-4" />
              : <Moon className="w-4 h-4" />
            }
          </button>
        </div>
      </div>
    </header>
  );
}
