import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, SlidersHorizontal, X, Layers, Search, Eye } from 'lucide-react';
import { mockIssues, mockCategories } from '../data/mockData';
import type { Issue } from '../data/mockData';

export const IssueMapPage: React.FC = () => {
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(mockIssues[0]);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterSeverity, setFilterSeverity] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [distance, setDistance] = useState<number>(5);
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);

  // Filter issues based on choices
  const filteredIssues = mockIssues.filter((issue) => {
    const catMatch = filterCategory === 'All' || issue.category === filterCategory;
    const sevMatch = filterSeverity === 'All' || issue.severity === filterSeverity;
    const statMatch = filterStatus === 'All' || issue.status === filterStatus;
    return catMatch && sevMatch && statMatch;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low': return 'text-slate-500 fill-slate-500 bg-slate-50 dark:bg-slate-900';
      case 'Medium': return 'text-amber-500 fill-amber-500 bg-amber-50 dark:bg-amber-950/20';
      case 'High': return 'text-orange-500 fill-orange-500 bg-orange-50 dark:bg-orange-950/20';
      case 'Critical': return 'text-red-500 fill-red-500 bg-red-50 dark:bg-red-950/20';
      default: return 'text-slate-500 fill-slate-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Reported': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Verified': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Assigned': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'In Progress': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400';
      case 'Resolved': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-4rem)] overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Sidebar Filter Panel (Left) */}
      <aside className={`fixed md:relative inset-y-16 md:inset-y-0 left-0 z-30 w-72 border-r border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 transition-transform duration-300 md:translate-x-0 ${
        showFiltersMobile ? 'translate-x-0' : '-translate-x-full'
      } flex flex-col justify-between`}>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <SlidersHorizontal className="h-4.5 w-4.5 text-primary" />
              Filter Reports
            </h2>
            <button className="md:hidden" onClick={() => setShowFiltersMobile(false)}>
              <X className="h-5 w-5 text-slate-500" />
            </button>
          </div>

          {/* Search Location Mockup */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search city/street..."
              defaultValue="San Francisco, CA"
              className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            />
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            >
              <option value="All">All Categories</option>
              {mockCategories.map((c, i) => (
                <option key={i} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Severity Filter */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Severity</label>
            <div className="grid grid-cols-2 gap-2">
              {['All', 'Low', 'Medium', 'High', 'Critical'].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setFilterSeverity(sev)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    filterSeverity === sev
                      ? 'border-primary bg-primary/5 text-primary dark:bg-primary/20'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-850 dark:bg-slate-950 dark:text-slate-400'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            >
              <option value="All">All Statuses</option>
              <option value="Reported">Reported</option>
              <option value="Verified">Verified</option>
              <option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {/* Distance Filter */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Distance Limit</label>
              <span className="font-semibold text-slate-700 dark:text-slate-350">{distance} miles</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-primary h-1 bg-slate-200 rounded-lg cursor-pointer dark:bg-slate-800"
            />
          </div>
        </div>

        <div className="text-[11px] text-slate-400 dark:text-slate-600 flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5" />
          <span>Active layer: Hybrid Vector Map</span>
        </div>
      </aside>

      {/* Main Map Canvas Area (Center) */}
      <main className="flex-grow relative h-full bg-slate-200 dark:bg-slate-900 flex items-center justify-center">
        {/* Toggle Filters Mobile Floating Button */}
        <button
          onClick={() => setShowFiltersMobile(true)}
          className="absolute top-4 left-4 z-20 md:hidden flex items-center gap-2 rounded-xl bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold border border-slate-200 dark:border-slate-800 shadow-lg text-slate-800 dark:text-slate-200"
        >
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          Filter
        </button>

        {/* Vector SVG Map Representation */}
        <svg className="w-full h-full text-slate-300 dark:text-slate-800/80" fill="none" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
          {/* Background land */}
          <rect width="800" height="600" fill="currentColor" className="text-slate-100 dark:text-slate-950" />
          
          {/* Park (Green area) */}
          <path d="M 50,50 L 300,50 L 300,200 L 50,200 Z" fill="currentColor" className="text-emerald-500/10 dark:text-emerald-500/5" />
          <text x="70" y="80" className="text-[10px] font-semibold fill-emerald-500/60 uppercase">Golden Gate Park</text>

          {/* Water bay (Blue area) */}
          <path d="M 500,0 L 800,0 L 800,250 L 600,250 Z" fill="currentColor" className="text-blue-500/10 dark:text-blue-500/5" />
          
          {/* Roads & Streets Grid */}
          <path d="M 0,100 L 800,100 M 0,250 L 800,250 M 0,400 L 800,400 M 0,520 L 800,520" stroke="currentColor" strokeWidth="6" className="text-white dark:text-slate-900" />
          <path d="M 0,100 L 800,100 M 0,250 L 800,250 M 0,400 L 800,400 M 0,520 L 800,520" stroke="currentColor" strokeWidth="1" className="text-slate-250 dark:text-slate-800" />
          
          <path d="M 150,0 V 600 M 350,0 V 600 M 550,0 V 600 M 700,0 V 600" stroke="currentColor" strokeWidth="6" className="text-white dark:text-slate-900" />
          <path d="M 150,0 V 600 M 350,0 V 600 M 550,0 V 600 M 700,0 V 600" stroke="currentColor" strokeWidth="1" className="text-slate-250 dark:text-slate-800" />

          {/* Road labels */}
          <text x="160" y="20" className="text-[8px] fill-slate-400 rotate-90 transform origin-left">Franklin St</text>
          <text x="360" y="20" className="text-[8px] fill-slate-400 rotate-90 transform origin-left">Van Ness Ave</text>
          <text x="5" y="115" className="text-[8px] fill-slate-400">Broadway St</text>
          <text x="5" y="265" className="text-[8px] fill-slate-400">Lombard St</text>

          {/* Clustered Marker Mockup */}
          <g className="cursor-pointer">
            <circle cx="250" cy="180" r="16" className="fill-primary/20 stroke-primary" strokeWidth="1.5" />
            <circle cx="250" cy="180" r="12" className="fill-primary" />
            <text x="250" y="184" textAnchor="middle" className="text-[10px] font-extrabold fill-white">12</text>
          </g>

          <g className="cursor-pointer">
            <circle cx="600" cy="450" r="14" className="fill-primary/20 stroke-primary" strokeWidth="1.5" />
            <circle cx="600" cy="450" r="10" className="fill-primary" />
            <text x="600" y="453" textAnchor="middle" className="text-[9px] font-extrabold fill-white">8</text>
          </g>

          {/* Individual Interactive Issue Markers */}
          {filteredIssues.map((issue) => {
            const isSelected = selectedIssue?.id === issue.id;
            // Map lat/lng coordinates to standard SVG layout coordinates (mocked positions)
            let x = 350;
            let y = 250;
            if (issue.id === 'issue-101') { x = 350; y = 250; }
            if (issue.id === 'issue-102') { x = 450; y = 100; }
            if (issue.id === 'issue-103') { x = 150; y = 400; }
            if (issue.id === 'issue-104') { x = 550; y = 250; }
            if (issue.id === 'issue-105') { x = 350; y = 520; }

            const colorStyle = getSeverityColor(issue.severity);

            return (
              <g
                key={issue.id}
                onClick={() => setSelectedIssue(issue)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle cx={x} cy={y} r="14" className="fill-primary/10 stroke-primary/30 animate-pulse" strokeWidth="2" />
                )}
                <path
                  d={`M ${x} ${y-12} C ${x-6} ${y-12} ${x-6} ${y} ${x} ${y} C ${x+6} ${y} ${x+6} ${y-12} ${x} ${y-12} Z`}
                  className={`${colorStyle} transition-all duration-200 ${isSelected ? 'scale-125 origin-center' : ''}`}
                />
                <circle cx={x} cy={y-6} r="2.5" className="fill-white" />
              </g>
            );
          })}
        </svg>

        {/* Zoom controls */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 shadow-lg">
          <button className="h-8 w-8 font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm">+</button>
          <button className="h-8 w-8 font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm">-</button>
        </div>
      </main>

      {/* Right Side Issue Details Panel */}
      <aside className="w-full md:w-80 border-t md:border-t-0 md:border-l border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between">
        {selectedIssue ? (
          <div className="flex-grow flex flex-col justify-between">
            <div>
              {/* Image */}
              <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-800">
                <img
                  src={selectedIssue.imageUrl}
                  alt={selectedIssue.title}
                  className="h-full w-full object-cover"
                />
                <span className={`absolute top-4 left-4 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getSeverityColor(selectedIssue.severity)}`}>
                  {selectedIssue.severity} Severity
                </span>
              </div>

              {/* Info Body */}
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase">{selectedIssue.category}</span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1 leading-snug">{selectedIssue.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-500 mt-2">
                    <MapPin className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                    <span className="truncate">{selectedIssue.location.address}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-400">Status</span>
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${getStatusColor(selectedIssue.status)}`}>
                    {selectedIssue.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-slate-400">Description</span>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-4">
                    {selectedIssue.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              <Link
                to={`/issue/${selectedIssue.id}`}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-center text-sm font-semibold text-white shadow-md shadow-primary/20 hover:bg-primary-hover active:scale-95 transition-all"
              >
                <Eye className="h-4 w-4" />
                View Full Details
              </Link>
              <button
                onClick={() => setSelectedIssue(null)}
                className="w-full text-center text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 py-1 transition-colors"
              >
                Close Panel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center p-6 text-center text-slate-400 dark:text-slate-500">
            <MapPin className="h-10 w-10 text-slate-300 dark:text-slate-800 mb-2" />
            <p className="text-sm font-semibold">No Issue Selected</p>
            <p className="text-xs mt-1 max-w-[200px]">Click a marker on the map to display report details here.</p>
          </div>
        )}
      </aside>
    </div>
  );
};
