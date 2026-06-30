import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle2, ShieldAlert, Award, Search, ArrowRight, Construction, Lightbulb, Trash2, Droplets, Paintbrush, Trees, ChevronRight, MessageSquare, ThumbsUp, Activity } from 'lucide-react';
import { mockIssues, mockLeaderboard, mockCategories } from '../data/mockData';

// Map icon strings to Lucide components
const iconMap: Record<string, React.ComponentType<any>> = {
  Construction: Construction,
  Lightbulb: Lightbulb,
  Trash2: Trash2,
  Droplets: Droplets,
  Paintbrush: Paintbrush,
  Trees: Trees,
};

export const DashboardPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Stats definition
  const stats = [
    { label: 'Total Issues Nearby', value: '24', detail: 'Within 2 miles', icon: MapPin, color: 'text-primary bg-primary/10' },
    { label: 'Resolved This Week', value: '14', detail: '+12% from last week', icon: CheckCircle2, color: 'text-success bg-success/10' },
    { label: 'Community Score', value: '840', detail: 'Rank #3 this month', icon: Award, color: 'text-purple-600 bg-purple-500/10' },
    { label: 'Active Reports', value: '3', detail: '2 in progress, 1 verified', icon: ShieldAlert, color: 'text-amber-600 bg-amber-500/10' },
  ];

  // Filter issues based on search and category
  const filteredIssues = mockIssues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          issue.location.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? issue.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'Low': return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
      case 'Medium': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/50';
      case 'High': return 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/20 dark:text-orange-400 dark:border-orange-900/50';
      case 'Critical': return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/50';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Reported': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400';
      case 'Verified': return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/20 dark:text-purple-400';
      case 'Assigned': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400';
      case 'In Progress': return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/20 dark:text-indigo-400';
      case 'Resolved': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400';
      default: return 'bg-slate-50 text-slate-700';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10 bg-slate-50/50 dark:bg-slate-950/20 min-h-screen">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Citizen Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Real-time civic alerts and activities in your neighborhood.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search local reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-primary/45"
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{stat.label}</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{stat.detail}</span>
              </div>
              <div className={`rounded-xl p-3 ${stat.color}`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Categories Horizontal Selector */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Issue Categories</h2>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Clear Filter
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {mockCategories.map((cat, idx) => {
            const Icon = iconMap[cat.icon] || Construction;
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={idx}
                onClick={() => setSelectedCategory(isSelected ? null : cat.name)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all ${
                  isSelected
                    ? 'border-primary bg-primary/5 text-primary dark:bg-primary/20 dark:border-primary'
                    : 'border-slate-200/85 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-850 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-800'
                }`}
              >
                <div className={`rounded-xl p-2.5 ${cat.color} mb-3`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold truncate max-w-full">{cat.name}</span>
                <span className="text-[10px] text-slate-400 mt-0.5">{cat.count} reports</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Nearby Issues List (2/3 width) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Nearby Issues</h2>
            <Link to="/map" className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
              View on Map
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="space-y-4">
            {filteredIssues.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm font-semibold text-slate-500">No issues found matching your filters.</p>
              </div>
            ) : (
              filteredIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-5"
                >
                  {/* Issue Image */}
                  <div className="relative h-32 w-full sm:w-44 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 dark:bg-slate-800">
                    <img
                      src={issue.imageUrl}
                      alt={issue.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className={`absolute top-2 left-2 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getSeverityStyle(issue.severity)}`}>
                      {issue.severity}
                    </span>
                  </div>

                  {/* Issue Info */}
                  <div className="flex-grow flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{issue.category}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="text-xs text-slate-400 dark:text-slate-500">{issue.location.neighborhood}</span>
                      </div>
                      <Link to={`/issue/${issue.id}`} className="block">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1 group-hover:text-primary transition-colors">
                          {issue.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {issue.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 mt-1">
                      <div className="flex items-center gap-3">
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusStyle(issue.status)}`}>
                          {issue.status}
                        </span>
                        <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                          <ThumbsUp className="h-3 w-3" /> {issue.upvotes}
                        </span>
                        <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                          <MessageSquare className="h-3 w-3" /> {issue.comments.length}
                        </span>
                      </div>
                      <Link
                        to={`/issue/${issue.id}`}
                        className="text-xs font-semibold text-primary flex items-center gap-1 hover:underline"
                      >
                        Details
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sidebar panels (1/3 width) */}
        <div className="space-y-8">
          {/* Leaderboard Panel */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Leaderboard</h2>
              <Link to="/leaderboard" className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                Full Rank
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="space-y-4">
              {mockLeaderboard.slice(0, 3).map((user, idx) => (
                <div key={user.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-400 w-4">{idx + 1}</span>
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">{user.name}</h4>
                      <p className="text-[10px] text-slate-400">{user.badges[0]}</p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">{user.points} pts</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm space-y-6">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Recent Activity</h2>
            </div>
            <div className="relative border-l-2 border-slate-100 dark:border-slate-800 pl-4 space-y-6">
              <div className="relative">
                <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-slate-900" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">Alex Rivera reported a new Pothole</p>
                <p className="text-[10px] text-slate-400 mt-0.5">June 23, 2026 - 08:30 AM</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-purple-500 ring-4 ring-white dark:ring-slate-900" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">Sarah Jenkins verified Street Lamp failure</p>
                <p className="text-[10px] text-slate-400 mt-0.5">June 24, 2026 - 12:00 PM</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-indigo-500 ring-4 ring-white dark:ring-slate-900" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">City Contractor assigned to Division Underpass</p>
                <p className="text-[10px] text-slate-400 mt-0.5">June 25, 2026 - 08:30 AM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
