import React from 'react';
import { Award, Eye, FileText, CheckCircle2, ShieldCheck, MapPin, Calendar, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const ProfilePage: React.FC = () => {
  const { user: authUser, profile, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const getJoinedDate = () => {
    if (!profile?.created_at) return 'Recently';
    const date = new Date(profile.created_at);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  // Determine badges dynamically
  const badgesList = [];
  
  if (profile?.reports && profile.reports >= 10) {
    badgesList.push({ 
      name: 'Community Hero', 
      icon: Award, 
      desc: 'Earned for reporting 10 verified issues', 
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20' 
    });
  } else if (profile?.badge === 'Community Hero') {
    badgesList.push({ 
      name: 'Community Hero', 
      icon: Award, 
      desc: 'Earned for reporting 10 verified issues', 
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20' 
    });
  }
  
  if (profile?.verifications && profile.verifications >= 30) {
    badgesList.push({ 
      name: 'Local Guardian', 
      icon: ShieldCheck, 
      desc: 'Earned for verifying 30 neighbor reports', 
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' 
    });
  } else if (profile?.badge === 'Local Guardian') {
    badgesList.push({ 
      name: 'Local Guardian', 
      icon: ShieldCheck, 
      desc: 'Earned for verifying 30 neighbor reports', 
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' 
    });
  }

  if (profile?.badge === 'Civic Champion') {
    badgesList.push({ 
      name: 'Civic Champion', 
      icon: CheckCircle2, 
      desc: 'Earned for 90% resolution verification rate', 
      color: 'text-purple-500 bg-purple-505/10 dark:bg-purple-950/20' 
    });
  }

  if (badgesList.length === 0) {
    badgesList.push({
      name: profile?.badge || 'Civic Novice',
      icon: Award,
      desc: 'Start reporting and verifying to unlock more badges!',
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20'
    });
  }

  const user = {
    name: profile?.full_name || authUser?.email?.split('@')[0] || 'Civic User',
    avatarUrl: profile?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    bio: `@${profile?.username || 'user'} | Active citizen contributing to the neighborhood.`,
    points: profile?.points ?? 0,
    reportsCount: profile?.reports ?? 0,
    verificationsCount: profile?.verifications ?? 0,
    joinedDate: getJoinedDate(),
    badges: badgesList,
    timeline: [
      {
        id: 't-1',
        type: 'report',
        title: 'Joined CivicHero',
        detail: 'Account registered and verified with Supabase.',
        timestamp: getJoinedDate(),
        link: '#'
      }
    ]
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 bg-slate-50/50 dark:bg-slate-950/20 min-h-screen">
      {/* Profile Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column - User Info Card */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 md:p-8 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm text-center space-y-6">
          <div className="flex flex-col items-center">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="h-28 w-28 rounded-full object-cover ring-4 ring-primary/10 mb-4"
            />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
            <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
              <MapPin className="h-4 w-4 text-slate-350" />
              <span>SOMA, San Francisco</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {user.bio}
          </p>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-center gap-4 text-xs font-semibold text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-4.5 w-4.5" />
              Member since {user.joinedDate}
            </span>
          </div>

          {/* Badges Grid inside user card */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider text-left">Achievement Badges</h3>
            <div className="space-y-2.5">
              {user.badges.map((badge, idx) => {
                const Icon = badge.icon;
                return (
                  <div key={idx} className="flex items-center gap-3 text-left">
                    <div className={`rounded-xl p-2 flex-shrink-0 ${badge.color}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-none">{badge.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{badge.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sign Out Button */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/50 hover:bg-rose-50 dark:bg-rose-950/20 dark:border-rose-900/50 dark:hover:bg-rose-950/40 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400 active:scale-95 transition-all cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>


        {/* Right Column - Stats & History */}
        <div className="lg:col-span-2 space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-primary">{user.points}</span>
              <p className="text-[10px] sm:text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">Points Earned</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">{user.reportsCount}</span>
              <p className="text-[10px] sm:text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">Reports Logged</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">{user.verificationsCount}</span>
              <p className="text-[10px] sm:text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">Verifications</p>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 dark:border-slate-805 dark:bg-slate-900 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Activity History
            </h2>

            <div className="relative border-l-2 border-slate-100 dark:border-slate-800 pl-6 space-y-8">
              {user.timeline.map((act) => (
                <div key={act.id} className="relative">
                  {/* Indicator Icon */}
                  <span className={`absolute -left-[31px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                    act.type === 'report'
                      ? 'bg-blue-500 border-blue-500 text-white'
                      : 'bg-emerald-500 border-emerald-500 text-white'
                  }`}>
                    {act.type === 'report' ? (
                      <FileText className="h-3 w-3" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                  </span>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">{act.title}</h4>
                      <p className="text-[10px] text-slate-450 dark:text-slate-400 mt-0.5">{act.detail}</p>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                      <span className="text-[9px] text-slate-400 font-semibold">{act.timestamp}</span>
                      <Link
                        to={act.link}
                        className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-350"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
