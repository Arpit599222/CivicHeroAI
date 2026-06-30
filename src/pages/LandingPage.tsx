import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, MapPin, Zap, Award, ArrowRight, ArrowUpRight, Clock, Users } from 'lucide-react';

export const LandingPage: React.FC = () => {
  // Stat data
  const stats = [
    { label: 'Avg. Resolution Time', val: '24 hrs', detail: 'down from 14 days', icon: Clock, color: 'text-primary bg-primary/10' },
    { label: 'Issues Resolved', val: '12,480+', detail: 'across 45 city sectors', icon: ShieldCheck, color: 'text-success bg-success/10' },
    { label: 'Active Citizens', val: '84,000+', detail: 'verifying & helping daily', icon: Users, color: 'text-purple-500 bg-purple-500/10' },
  ];

  // Features data
  const features = [
    {
      title: 'AI Smart Verification',
      desc: 'Our AI model immediately categorizes issues, gauges severity, detects duplicate reports, and estimates repair efforts using real-time photo analysis.',
      icon: Zap,
    },
    {
      title: 'Dynamic Geo-Mapping',
      desc: 'Interactive live maps allow citizens and city departments to visualize priority clusters, track crew dispatch, and view local heatmaps.',
      icon: MapPin,
    },
    {
      title: 'Gamified Civic Rewards',
      desc: 'Earn points and achievement badges like "Community Hero" and "Local Guardian" for reporting verified issues and validating neighbor reports.',
      icon: Award,
    },
  ];

  // How it works steps
  const steps = [
    { num: '01', title: 'Capture & Snap', desc: 'Snap a picture or video of any civic issue. The AI analyzes it instantly.' },
    { num: '02', title: 'Community Vote', desc: 'Local residents verify the report in seconds to ensure accuracy.' },
    { num: '03', title: 'Municipal Dispatch', desc: 'Issue is assigned directly to the city contractor with full routing info.' },
    { num: '04', title: 'Track Resolution', desc: 'Get notified in real-time when the issue is resolved with verification photo.' },
  ];

  return (
    <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative flex min-h-[85vh] items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
        {/* Animated City Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20 dark:opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Grid Lines */}
            <path d="M0 700 H1440" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
            <path d="M0 600 H1440" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
            <path d="M0 500 H1440" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
            
            {/* Road Perspective */}
            <path d="M720 300 L0 800" stroke="currentColor" strokeWidth="2" />
            <path d="M720 300 L1440 800" stroke="currentColor" strokeWidth="2" />
            <path d="M720 300 V800" stroke="currentColor" strokeWidth="1.5" strokeDasharray="10 10" />

            {/* Stylized Buildings */}
            <rect x="100" y="450" width="120" height="250" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="250" y="350" width="100" height="350" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="400" y="480" width="140" height="220" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
            
            <rect x="900" y="400" width="110" height="300" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="1050" y="320" width="130" height="380" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="1220" y="460" width="100" height="240" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />

            {/* Animated Nodes / Issues */}
            <circle cx="720" cy="500" r="10" className="fill-primary/20 stroke-primary animate-ping" strokeWidth="2" />
            <circle cx="720" cy="500" r="4" className="fill-primary" />

            <circle cx="500" cy="620" r="10" className="fill-success/20 stroke-success animate-ping" strokeWidth="2" />
            <circle cx="500" cy="620" r="4" className="fill-success" />

            <circle cx="950" cy="580" r="10" className="fill-warning/20 stroke-warning animate-ping" strokeWidth="2" />
            <circle cx="950" cy="580" r="4" className="fill-warning" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            Civic Technology Redefined
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-7xl font-extrabold tracking-tight"
          >
            See It. Report It.<br />
            <span className="bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">Fix It.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed"
          >
            AI-powered platform for reporting, tracking, and resolving community issues. Help build a better neighborhood today.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              to="/report"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-hover active:scale-95 transition-all"
            >
              Report Issue
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/map"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 px-8 py-4 text-base font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/80 transition-all"
            >
              Explore Map
              <ArrowUpRight className="h-5 w-5 text-slate-400" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Problem Statistics Section */}
      <section className="border-t border-slate-200/80 dark:border-slate-800/80 py-24 bg-white dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Traditional city report tools are broken.
            </h2>
            <p className="text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Phone hotlines, slow websites, and lack of transparency lead to unattended problems. CivicHero AI makes resolution instantaneous.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900 transition-all"
                >
                  <div className={`inline-flex rounded-xl p-3 ${stat.color} mb-6`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">{stat.val}</h3>
                  <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">{stat.label}</p>
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{stat.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Key Innovations</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Civic technology that actually works.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="relative flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800/80 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-6">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Resolution Loop</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              From report to resolution in 4 steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {steps.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="text-6xl font-black text-slate-200/80 dark:text-slate-800/50 group-hover:text-primary/20 transition-colors mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
            <div className="space-y-6 max-w-lg z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                Live Community Impact
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Empowering the future of local governance.
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                By enabling real-time feedback loops, neighborhoods recover faster, public service budgets are optimized, and residents enjoy transparency.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 z-10 w-full md:w-auto">
              <div className="border-l-2 border-primary/40 pl-6">
                <h4 className="text-3xl font-extrabold text-white">85%</h4>
                <p className="text-slate-400 text-xs mt-1">Faster Response Rates</p>
              </div>
              <div className="border-l-2 border-primary/40 pl-6">
                <h4 className="text-3xl font-extrabold text-white">4.8★</h4>
                <p className="text-slate-400 text-xs mt-1">Contractor Service Rating</p>
              </div>
              <div className="border-l-2 border-primary/40 pl-6">
                <h4 className="text-3xl font-extrabold text-white">92%</h4>
                <p className="text-slate-400 text-xs mt-1">Citizen Trust Rating</p>
              </div>
              <div className="border-l-2 border-primary/40 pl-6">
                <h4 className="text-3xl font-extrabold text-white">600T</h4>
                <p className="text-slate-400 text-xs mt-1">CO2 Footprint Saved</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Voices from the block</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Loved by citizens, trusted by cities.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic">
                "Our neighborhood streetlight was broken for two months. Using CivicHero AI, I snapped a photo on my way to dinner, and it was fixed by tomorrow noon. The updates kept me in the loop!"
              </p>
              <div className="mt-6 flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80"
                  alt="Chloe Zhao"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Chloe Zhao</h4>
                  <p className="text-xs text-slate-400">Mission District Resident</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic">
                "We get issues classified automatically into public works work queues without manual triage. The pre-verification by the community cuts down fake or low-priority reports by 90%."
              </p>
              <div className="mt-6 flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80"
                  alt="Arthur Pendelton"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Arthur Pendelton</h4>
                  <p className="text-xs text-slate-400">Director of Public Works</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Ready to make your neighborhood better?
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Join thousands of active residents who are reporting and verifying neighborhood issues. Together we can build a better home.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/report"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-hover active:scale-95 transition-all"
            >
              Report First Issue
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 px-8 py-4 text-base font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/80 transition-all"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
