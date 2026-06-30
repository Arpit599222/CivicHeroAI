import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, ThumbsUp, MessageSquare, CheckCircle, XCircle, Send, ArrowLeft, Calendar, ShieldCheck } from 'lucide-react';
import { mockIssues } from '../data/mockData';
import type { Issue, Comment } from '../data/mockData';

export const IssueDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  // Find issue by URL param, fallback to first issue if not found
  const initialIssue = mockIssues.find((issue) => issue.id === id) || mockIssues[0];
  const [issue, setIssue] = useState<Issue>(initialIssue);
  const [verificationRecorded, setVerificationRecorded] = useState<'confirmed' | 'rejected' | null>(null);
  const [userComment, setUserComment] = useState('');

  const handleVote = (type: 'confirm' | 'reject') => {
    if (verificationRecorded) return; // limit to one vote
    setVerificationRecorded(type === 'confirm' ? 'confirmed' : 'rejected');
    setIssue((prev) => ({
      ...prev,
      verifications: type === 'confirm' ? prev.verifications + 1 : prev.verifications,
      upvotes: type === 'confirm' ? prev.upvotes + 1 : prev.upvotes,
    }));
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userComment.trim()) return;

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      author: 'Alex Rivera',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      content: userComment,
      timestamp: 'Just now',
    };

    setIssue((prev) => ({
      ...prev,
      comments: [newComment, ...prev.comments],
    }));
    setUserComment('');
  };

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'Low': return 'bg-slate-105 text-slate-700 dark:bg-slate-800 dark:text-slate-350 border-slate-200';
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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 bg-slate-50/50 dark:bg-slate-950/20 min-h-screen">
      {/* Back to Dashboard */}
      <div>
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      {/* Title & Info Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-850 pb-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{issue.category}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-slate-350 dark:bg-slate-700" />
            <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${getSeverityStyle(issue.severity)}`}>
              {issue.severity} Severity
            </span>
            <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${getStatusStyle(issue.status)}`}>
              {issue.status}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            {issue.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-slate-400" />
              Reported on {new Date(issue.reportedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
            </span>
            <span className="flex items-center gap-1.5">
              <img
                src={issue.reportedByAvatar}
                alt={issue.reportedBy}
                className="h-5 w-5 rounded-full object-cover"
              />
              By {issue.reportedBy}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-850 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">
            <ThumbsUp className="h-4 w-4 text-slate-400" />
            Upvote ({issue.upvotes})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Large Image */}
          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-850 aspect-video bg-slate-100 dark:bg-slate-800 relative">
            <img
              src={issue.imageUrl}
              alt={issue.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Description */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 dark:border-slate-805 dark:bg-slate-900 space-y-4 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Description</h2>
            <p className="text-sm text-slate-655 dark:text-slate-300 leading-relaxed">
              {issue.description}
            </p>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
              <MapPin className="h-4.5 w-4.5 text-primary flex-shrink-0" />
              <span>{issue.location.address} ({issue.location.neighborhood})</span>
            </div>
          </div>

          {/* Community Verification Section */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 dark:border-slate-805 dark:bg-slate-900 space-y-6 shadow-sm">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white">
              <ShieldCheck className="h-5.5 w-5.5 text-success" />
              <h2 className="text-lg font-bold">Community Verification</h2>
            </div>
            
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              To expedite city contractor dispatch, help verify this issue is present and accurately described. Community verifications prevent municipal resource waste.
            </p>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-500">
                <span>Verification Threshold</span>
                <span className="text-success">{issue.verifications} / 20 Confirmed</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-success h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((issue.verifications / 20) * 100, 100)}%` }}
                />
              </div>
            </div>

            {verificationRecorded ? (
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  Thank you! Your verification feedback has been logged. You earned <strong className="text-primary">+15 Civic Points</strong>.
                </p>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => handleVote('confirm')}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-success/10 border border-success/20 py-3 text-xs font-bold text-success hover:bg-success hover:text-white transition-all"
                >
                  <CheckCircle className="h-4.5 w-4.5" />
                  Confirm Issue Exists
                </button>
                <button
                  onClick={() => handleVote('reject')}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-danger/10 border border-danger/20 py-3 text-xs font-bold text-danger hover:bg-danger hover:text-white transition-all"
                >
                  <XCircle className="h-4.5 w-4.5" />
                  Reject / Duplicate
                </button>
              </div>
            )}
          </div>

          {/* Comments Section */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 dark:border-slate-805 dark:bg-slate-900 space-y-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-slate-400" />
              Discussion ({issue.comments.length})
            </h2>

            {/* Comment Form */}
            <form onSubmit={handleAddComment} className="flex gap-4">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                alt="Active user avatar"
                className="h-10 w-10 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-grow flex gap-2">
                <input
                  type="text"
                  placeholder="Share details or updates..."
                  value={userComment}
                  onChange={(e) => setUserComment(e.target.value)}
                  className="flex-grow px-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-primary px-4 py-2 text-white hover:bg-primary-hover active:scale-95 transition-all flex items-center justify-center"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              {issue.comments.map((comment) => (
                <div key={comment.id} className="flex gap-4">
                  <img
                    src={comment.avatarUrl}
                    alt={comment.author}
                    className="h-9 w-9 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{comment.author}</span>
                      {comment.role && (
                        <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-primary dark:bg-primary/20">
                          {comment.role}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400">{comment.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-655 dark:text-slate-400 leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1/3 width) */}
        <div className="space-y-8">
          {/* Resolution Timeline */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-805 dark:bg-slate-900 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs text-slate-400">Resolution Progress</h2>
            
            <div className="relative border-l-2 border-slate-100 dark:border-slate-800 pl-6 space-y-8">
              {issue.timeline.map((event, idx) => {
                const isCompleted = event.active;
                return (
                  <div key={idx} className="relative group">
                    {/* Ring Icon */}
                    <span className={`absolute -left-[31px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                      isCompleted
                        ? 'bg-primary border-primary text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-350 dark:bg-slate-900 dark:border-slate-850'
                    }`}>
                      {isCompleted && <CheckCircle className="h-4 w-4 text-white fill-primary" />}
                    </span>
                    
                    <div className="space-y-0.5">
                      <h4 className={`text-xs font-bold ${isCompleted ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                        {event.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed">
                        {event.description}
                      </p>
                      <span className="text-[9px] text-slate-400 font-semibold block pt-0.5">
                        {event.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mini Map representation */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-805 dark:bg-slate-900 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs text-slate-400">Geographic Location</h2>
            <div className="h-44 w-full rounded-2xl bg-slate-100 border border-slate-200 dark:bg-slate-950 dark:border-slate-800 overflow-hidden relative flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full text-slate-200 dark:text-slate-900" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 30h400M0 90h400M0 150h400M60 0v200M180 0v200M300 0v200" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div className="relative z-10 flex flex-col items-center gap-1 text-primary bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl shadow-md text-[10px] font-bold dark:bg-slate-900/95 dark:text-white">
                <MapPin className="h-4.5 w-4.5 text-primary animate-bounce" />
                <span>{issue.location.neighborhood}</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{issue.location.address}</p>
              <p className="text-[10px] text-slate-400">GPS: {issue.location.lat.toFixed(4)}, {issue.location.lng.toFixed(4)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
