import React from 'react';
import { Award, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { mockLeaderboard } from '../data/mockData';

export const LeaderboardPage: React.FC = () => {
  // Sort users by points
  const sortedUsers = [...mockLeaderboard].sort((a, b) => b.points - a.points);

  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case 'Community Hero': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400';
      case 'Local Guardian': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400';
      case 'Civic Champion': return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/20 dark:text-purple-400';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'text-amber-500 bg-amber-50 border-amber-250 dark:bg-amber-950/30';
      case 2: return 'text-slate-400 bg-slate-50 border-slate-200 dark:bg-slate-900/30';
      case 3: return 'text-amber-700 bg-amber-50/50 border-amber-200/50 dark:bg-amber-900/10';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10 bg-slate-50/50 dark:bg-slate-950/20 min-h-screen">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Trophy className="h-8 w-8 text-amber-500" />
          Community Leaderboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Celebrating local heroes who keep our neighborhoods clean, safe, and operational.</p>
      </div>

      {/* Top 3 Podiums */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-6">
        {sortedUsers.slice(0, 3).map((user, idx) => {
          const rank = idx + 1;
          const isFirst = rank === 1;
          return (
            <div
              key={user.id}
              className={`relative rounded-3xl border bg-white p-6 dark:bg-slate-900 shadow-sm flex flex-col items-center text-center space-y-4 ${
                isFirst ? 'md:-translate-y-4 border-amber-250 ring-4 ring-amber-500/5 dark:ring-amber-500/10' : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              {/* Medal Flag */}
              <span className={`absolute top-0 right-6 px-3 py-1.5 rounded-b-xl text-xs font-black border-t-0 border ${getRankColor(rank)}`}>
                #{rank}
              </span>

              {/* Avatar */}
              <div className="relative">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className={`rounded-full object-cover ${isFirst ? 'h-24 w-24 ring-4 ring-amber-400' : 'h-20 w-20'}`}
                />
                {isFirst && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-white rounded-full p-1 shadow-md">
                    <Sparkles className="h-4.5 w-4.5" />
                  </span>
                )}
              </div>

              {/* Profile Details */}
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{user.name}</h3>
                <span className="text-xs font-extrabold text-primary">{user.points} Points</span>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {user.badges.map((b, i) => (
                  <span key={i} className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getBadgeStyle(b)}`}>
                    {b}
                  </span>
                ))}
              </div>

              {/* Quick statistics */}
              <div className="grid grid-cols-2 gap-4 w-full pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <h4 className="font-extrabold text-slate-900 dark:text-white">{user.reportsCount}</h4>
                  <p className="text-[10px] text-slate-400">Reports</p>
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 dark:text-white">{user.verificationsCount}</h4>
                  <p className="text-[10px] text-slate-400">Verifications</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Leaderboard Table Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Table List (2/3 width) */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-900 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-850">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Active Contributors</h2>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {sortedUsers.map((user, idx) => (
              <div key={user.id} className="flex items-center justify-between p-5 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-slate-400 w-6 text-center">{idx + 1}</span>
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</h4>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {user.badges.map((b, i) => (
                        <span key={i} className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-full border ${getBadgeStyle(b)}`}>
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="hidden sm:block text-right">
                    <span className="text-xs font-semibold text-slate-400">Stats</span>
                    <p className="text-xs text-slate-655 dark:text-slate-400 mt-0.5">
                      {user.reportsCount} Reports &bull; {user.verificationsCount} Verifs
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{user.points}</span>
                    <p className="text-[10px] text-slate-400">Points</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Info Card (1/3 width) */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              How Points Work
            </h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Submit Verified Report</h4>
                  <p className="text-slate-400 mt-0.5">Post an issue that achieves community verification.</p>
                </div>
                <span className="font-extrabold text-primary flex-shrink-0">+50 pts</span>
              </div>

              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Verify Street Issues</h4>
                  <p className="text-slate-400 mt-0.5">Confirm or reject neighbor reports in SOMA/Mission.</p>
                </div>
                <span className="font-extrabold text-primary flex-shrink-0">+15 pts</span>
              </div>

              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Confirm Issue Fix</h4>
                  <p className="text-slate-400 mt-0.5">Confirm city contractor fixed an issue locally.</p>
                </div>
                <span className="font-extrabold text-primary flex-shrink-0">+25 pts</span>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 flex gap-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <CheckCircle2 className="h-4.5 w-4.5 text-success flex-shrink-0 mt-0.5" />
              <span>
                Earn top points monthly to receive official certificates of appreciation and municipal volunteer badges.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
