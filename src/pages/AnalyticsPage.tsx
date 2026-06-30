import React from 'react';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { mockAnalytics } from '../data/mockData';

export const AnalyticsPage: React.FC = () => {
  const { summary, issueTrend, categoryDistribution, resolutionProgress } = mockAnalytics;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10 bg-slate-50/50 dark:bg-slate-950/20 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="h-8 w-8 text-primary" />
          Analytics Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Macro insights and operational metrics for district resolution speeds.</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Total Reports Logged</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{summary.totalReports}</h3>
            <span className="text-[10px] text-emerald-500 font-semibold mt-1 block">+18% vs last month</span>
          </div>
          <div className="rounded-xl p-3 bg-blue-50 text-blue-500 dark:bg-blue-950/25">
            <TrendingUp className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Resolution Rate</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{summary.resolutionRate}%</h3>
            <span className="text-[10px] text-emerald-500 font-semibold mt-1 block">City standard is 80%</span>
          </div>
          <div className="rounded-xl p-3 bg-emerald-50 text-emerald-500 dark:bg-emerald-950/25">
            <CheckCircle className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Avg. Resolution Time</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{summary.avgResolutionHours} hrs</h3>
            <span className="text-[10px] text-emerald-500 font-semibold mt-1 block">-4 hours from Q1</span>
          </div>
          <div className="rounded-xl p-3 bg-purple-50 text-purple-500 dark:bg-purple-950/25">
            <Clock className="h-6 w-6" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Active Issues</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{summary.activeIssues}</h3>
            <span className="text-[10px] text-amber-500 font-semibold mt-1 block">Triage queue healthy</span>
          </div>
          <div className="rounded-xl p-3 bg-amber-50 text-amber-500 dark:bg-amber-950/25">
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Issue Trend Line Chart (2/3 width) */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 md:p-8 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Issue Trend (Jan - Jun)</h2>
            <div className="flex gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-slate-500"><span className="h-2 w-2 rounded-full bg-primary" /> Reports</span>
              <span className="flex items-center gap-1.5 text-slate-500"><span className="h-2 w-2 rounded-full bg-success" /> Resolved</span>
            </div>
          </div>
          <div className="h-64 w-full flex items-end justify-between gap-6 pt-4 border-b border-l border-slate-100 dark:border-slate-800 pl-4 pb-2 relative">
            {/* SVG graph background grid lines */}
            <div className="absolute inset-x-0 bottom-1/4 border-b border-dashed border-slate-100 dark:border-slate-800" />
            <div className="absolute inset-x-0 bottom-2/4 border-b border-dashed border-slate-100 dark:border-slate-800" />
            <div className="absolute inset-x-0 bottom-3/4 border-b border-dashed border-slate-100 dark:border-slate-800" />

            {issueTrend.map((trend, i) => {
              // Calculate percentages for simple responsive vertical bars
              const reportsHeight = `${(trend.reports / 350) * 100}%`;
              const resolvedHeight = `${(trend.resolved / 350) * 100}%`;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end z-10 group relative">
                  {/* Hover tooltip */}
                  <div className="absolute opacity-0 group-hover:opacity-100 bottom-full bg-slate-950 text-white rounded-lg p-2 text-[10px] space-y-0.5 pointer-events-none transition-all shadow-xl -translate-y-2 text-center">
                    <p className="font-bold">{trend.month}</p>
                    <p>Reports: {trend.reports}</p>
                    <p>Resolved: {trend.resolved}</p>
                  </div>
                  <div className="flex items-end gap-1.5 w-full h-full justify-center">
                    <div
                      className="bg-primary hover:bg-primary-hover w-4 sm:w-6 rounded-t transition-all"
                      style={{ height: reportsHeight }}
                    />
                    <div
                      className="bg-success hover:bg-success/80 w-4 sm:w-6 rounded-t transition-all"
                      style={{ height: resolvedHeight }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-400">{trend.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Distribution Pie Chart (1/3 width) */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 md:p-8 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Category Distribution</h2>
          <div className="flex justify-center py-4">
            {/* SVG Pie Chart Mockup */}
            <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 32 32">
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#2563EB" strokeWidth="8" strokeDasharray="35 100" />
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#10B981" strokeWidth="8" strokeDasharray="25 100" strokeDashoffset="-35" />
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#F59E0B" strokeWidth="8" strokeDasharray="15 100" strokeDashoffset="-60" />
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#8B5CF6" strokeWidth="8" strokeDasharray="13 100" strokeDashoffset="-75" />
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#0ea5e9" strokeWidth="8" strokeDasharray="12 100" strokeDashoffset="-88" />
            </svg>
          </div>
          <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            {categoryDistribution.map((cat, idx) => {
              const colors = ['bg-primary', 'bg-success', 'bg-warning', 'bg-purple-500', 'bg-sky-500'];
              return (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-500">
                    <span className={`h-2.5 w-2.5 rounded-full ${colors[idx % colors.length]}`} />
                    <span className="font-semibold text-slate-655 dark:text-slate-400">{cat.name}</span>
                  </div>
                  <span className="font-extrabold text-slate-850 dark:text-slate-200">{cat.value}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Heatmap & Resolution Progress Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Heatmap Section (2/3 width) */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 md:p-8 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm space-y-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Active Alert Heatmap</h2>
            <p className="text-xs text-slate-400 mt-0.5">Concentration of reported issues across San Francisco districts.</p>
          </div>
          
          {/* Custom Heatmap Grid Representation */}
          <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850">
            {Array.from({ length: 48 }).map((_, idx) => {
              // Highlight specific squares to simulate high density areas
              let intensity = 'bg-slate-200/60 dark:bg-slate-850/50';
              if ([12, 14, 21, 22, 28, 30].includes(idx)) intensity = 'bg-primary/20 text-primary-dark';
              if ([13, 23, 29].includes(idx)) intensity = 'bg-primary/45';
              if ([36, 37, 44].includes(idx)) intensity = 'bg-danger/20';
              if ([45].includes(idx)) intensity = 'bg-danger/60';
              return (
                <div
                  key={idx}
                  className={`aspect-square rounded-lg flex items-center justify-center text-[8px] font-bold transition-all hover:scale-105 ${intensity}`}
                />
              );
            })}
          </div>

          <div className="flex gap-6 text-xs text-slate-500 font-semibold justify-end">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-slate-200 dark:bg-slate-850" /> Low Alert</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-primary/45" /> Medium Alert</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-danger/60" /> Critical Alert</span>
          </div>
        </div>

        {/* Resolution Progress Sidebar Table (1/3 width) */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 md:p-8 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Resolution Flow</h2>
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-semibold">Triage & Reported</span>
                <span className="font-extrabold text-slate-700 dark:text-slate-350">{resolutionProgress.reported}</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: '8%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-semibold">Community Verified</span>
                <span className="font-extrabold text-slate-700 dark:text-slate-350">{resolutionProgress.verified}</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full">
                <div className="bg-purple-500 h-full rounded-full" style={{ width: '15%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-semibold">Assigned to Crews</span>
                <span className="font-extrabold text-slate-700 dark:text-slate-350">{resolutionProgress.assigned}</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '12%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-semibold">Active Work Site</span>
                <span className="font-extrabold text-slate-700 dark:text-slate-350">{resolutionProgress.inProgress}</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full">
                <div className="bg-indigo-500 h-full rounded-full" style={{ width: '20%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-semibold">Resolved Archive</span>
                <span className="font-extrabold text-slate-700 dark:text-slate-350">{resolutionProgress.resolved}</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full">
                <div className="bg-success h-full rounded-full" style={{ width: '92%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
