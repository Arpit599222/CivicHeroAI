import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Pitch */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-bold text-white shadow-md shadow-primary/20">
                CH
              </span>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                CivicHero<span className="text-primary">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              Empowering citizens to co-create cleaner, safer, and smarter neighborhoods through AI-driven community reporting and verification.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Platform</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/dashboard" className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/map" className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  Issue Map
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Contact & Support</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="#" className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="mailto:support@civichero.ai" className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  support@civichero.ai
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 dark:text-slate-600">
            &copy; 2026 CivicHero AI Inc. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-500 dark:bg-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
