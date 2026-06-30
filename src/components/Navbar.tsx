import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Bell, Award, Map, BarChart3, User, Plus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const { user, profile } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const location = useLocation();


  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: User },
    { name: 'Issue Map', path: '/map', icon: Map },
    { name: 'Leaderboard', path: '/leaderboard', icon: Award },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-blue-600 font-extrabold text-white shadow-md shadow-primary/20">
              CH
            </span>
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-xl font-bold tracking-tight text-transparent dark:from-white dark:to-slate-200">
              CivicHero<span className="text-primary">AI</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? 'bg-primary/10 text-primary dark:bg-primary/20'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Report Issue Button (Desktop) */}
          <Link
            to="/report"
            className="hidden sm:flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary/25 hover:bg-primary-hover active:scale-95 transition-all"
          >
            <Plus className="h-4 w-4" />
            Report Issue
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-danger animate-pulse" />
            </button>

            {/* Notification Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-950">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="font-semibold text-slate-900 dark:text-white">Recent Updates</h3>
                </div>
                <div className="max-h-60 overflow-y-auto py-1">
                  <div className="flex gap-3 px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg cursor-pointer">
                    <div className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-white">Pothole Resolved!</p>
                      <p className="text-xs text-slate-500 mt-0.5">The pothole you reported on 5th Ave has been repaired.</p>
                      <span className="text-[10px] text-slate-400 dark:text-slate-600 mt-1 block">1 hour ago</span>
                    </div>
                  </div>
                  <div className="flex gap-3 px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg cursor-pointer">
                    <div className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-500" />
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-white">Community Score Up</p>
                      <p className="text-xs text-slate-500 mt-0.5">You earned +15 points for verifying a streetlight issue.</p>
                      <span className="text-[10px] text-slate-400 dark:text-slate-600 mt-1 block">5 hours ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile / Login Button */}
          {user ? (
            <Link
              to="/profile"
              className="flex items-center gap-2 border-l border-slate-200 pl-4 dark:border-slate-800"
            >
              <img
                src={profile?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                alt="User profile"
                className="h-8 w-8 rounded-xl object-cover ring-2 ring-primary/10"
              />
            </Link>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 border-l border-slate-200 pl-4 dark:border-slate-800 text-sm font-semibold text-primary hover:text-primary-hover"
            >
              Sign In
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold transition-all ${
                  isActive(link.path)
                    ? 'bg-primary/10 text-primary dark:bg-primary/20'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-5 w-5" />
                {link.name}
              </Link>
            );
          })}
          {user ? (
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <User className="h-5 w-5" />
              My Profile
            </Link>
          ) : (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold text-primary hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <User className="h-5 w-5" />
              Sign In
            </Link>
          )}
          <Link
            to="/report"
            onClick={() => setMobileMenuOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-center text-sm font-semibold text-white shadow-md shadow-primary/25 hover:bg-primary-hover transition-all"
          >
            <Plus className="h-4 w-4" />
            Report Issue
          </Link>
        </div>
      )}
    </header>
  );
};
