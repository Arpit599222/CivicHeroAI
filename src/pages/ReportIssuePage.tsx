import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, MapPin, ClipboardList, Eye, Check, AlertCircle, Cpu, Loader2 } from 'lucide-react';

export const ReportIssuePage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isUploading, setIsUploading] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiReport, setAiReport] = useState<{ type: string; severity: string; confidence: number } | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    address: '1045 Mission St, San Francisco, CA 94103',
    neighborhood: 'SOMA',
  });

  const steps = [
    { id: 1, name: 'Upload Media', icon: Upload },
    { id: 2, name: 'Location', icon: MapPin },
    { id: 3, name: 'Details', icon: ClipboardList },
    { id: 4, name: 'Preview & Submit', icon: Eye },
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    simulateUpload();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      simulateUpload();
    }
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setFileUploaded(true);
      runAiAnalysis();
    }, 1500);
  };

  const runAiAnalysis = () => {
    setAiAnalyzing(true);
    setTimeout(() => {
      setAiAnalyzing(false);
      setAiReport({
        type: 'Severe Pothole / Roadway Damage',
        severity: 'High',
        confidence: 0.94,
      });
      // Pre-fill some fields
      setFormData(prev => ({
        ...prev,
        title: 'Road Damage Near Intersection',
        category: 'Roads & Infrastructure',
        description: 'Large fissure in the roadway, about 6 inches deep. Poses immediate danger to bicycles and motorcyclists.'
      }));
    }, 2000);
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Report submitted successfully! Check dashboard for community verification status.');
    // reset form
    setCurrentStep(1);
    setFileUploaded(false);
    setAiReport(null);
    setFormData({
      title: '',
      category: '',
      description: '',
      address: '1045 Mission St, San Francisco, CA 94103',
      neighborhood: 'SOMA',
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 bg-slate-50/50 dark:bg-slate-950/20 min-h-screen">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Report a Civic Issue</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Our AI scans details to prioritize and route reports directly to responsive teams.</p>
      </div>

      {/* Steps Progress Indicator */}
      <div className="relative flex justify-between max-w-xl mx-auto items-center mb-8">
        <div className="absolute inset-x-0 top-1/2 h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0" />
        {steps.map((step) => {
          const StepIcon = step.icon;
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;
          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-sm border transition-all ${
                  isCompleted
                    ? 'bg-primary border-primary text-white'
                    : isActive
                    ? 'bg-white border-primary text-primary dark:bg-slate-900 ring-4 ring-primary/10'
                    : 'bg-slate-50 border-slate-200 text-slate-400 dark:bg-slate-900 dark:border-slate-800'
                }`}
              >
                {isCompleted ? <Check className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
              </div>
              <span className={`text-xs font-semibold ${isActive ? 'text-primary' : 'text-slate-400'}`}>
                {step.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step Form Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Main Step Wrapper */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 md:p-8 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* STEP 1: UPLOAD MEDIA */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Upload Image or Video</h3>
                  <div
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className="relative flex flex-col items-center justify-center border-2 border-dashed border-slate-350 rounded-2xl p-10 text-center hover:border-primary/50 transition-colors cursor-pointer dark:border-slate-800"
                  >
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-500 mb-4 dark:bg-slate-800/50">
                      <Upload className="h-6 w-6" />
                    </div>
                    {isUploading ? (
                      <div className="flex flex-col items-center gap-2">
                        <Loader2 className="h-6 w-6 text-primary animate-spin" />
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Uploading file...</span>
                      </div>
                    ) : fileUploaded ? (
                      <div className="space-y-2">
                        <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-success/15 text-success">
                          <Check className="h-5 w-5" />
                        </div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Image uploaded successfully</p>
                        <p className="text-xs text-slate-400">Drag in another file or click to change media</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Drag & drop photo or video</p>
                        <p className="text-xs text-slate-400">PNG, JPG, HEIC, or MP4 up to 50MB</p>
                        <p className="text-xs font-semibold text-primary mt-2">or browse files</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 2: LOCATION SELECTION */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Location Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Street Address</label>
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full mt-1.5 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Neighborhood</label>
                      <input
                        type="text"
                        value={formData.neighborhood}
                        onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                        className="w-full mt-1.5 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                    <div className="h-44 w-full rounded-2xl bg-slate-100 border border-slate-200 dark:bg-slate-950 dark:border-slate-800 overflow-hidden relative flex items-center justify-center">
                      {/* Stylized SVG Map Mockup */}
                      <svg className="absolute inset-0 w-full h-full text-slate-200 dark:text-slate-900" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 40h400M0 120h400M0 180h400M50 0v200M180 0v200M320 0v200" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      <div className="relative z-10 flex flex-col items-center gap-1.5 text-primary bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-md text-xs font-bold dark:bg-slate-900/90 dark:text-white">
                        <MapPin className="h-5 w-5 text-primary" />
                        Marker placed at location
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: DETAILS */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Issue Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Report Title</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. Broken streetlight on corner"
                        className="w-full mt-1.5 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full mt-1.5 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      >
                        <option value="">Select a Category</option>
                        <option value="Roads & Infrastructure">Roads & Infrastructure</option>
                        <option value="Street Lighting">Street Lighting</option>
                        <option value="Sanitation & Waste">Sanitation & Waste</option>
                        <option value="Water & Drainage">Water & Drainage</option>
                        <option value="Vandalism & Property">Vandalism & Property</option>
                        <option value="Parks & Trees">Parks & Trees</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={4}
                        placeholder="Describe the issue in detail..."
                        className="w-full mt-1.5 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: PREVIEW & SUBMIT */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Review Report Summary</h3>
                  <div className="space-y-4 border border-slate-150 rounded-2xl p-5 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/20">
                    <div className="grid grid-cols-3 gap-4 border-b border-slate-100 dark:border-slate-850 pb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Title</span>
                      <span className="col-span-2 text-sm font-semibold text-slate-800 dark:text-slate-200">{formData.title || 'N/A'}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 border-b border-slate-100 dark:border-slate-850 pb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Category</span>
                      <span className="col-span-2 text-sm font-semibold text-slate-800 dark:text-slate-200">{formData.category || 'N/A'}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 border-b border-slate-100 dark:border-slate-850 pb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Location</span>
                      <span className="col-span-2 text-sm font-semibold text-slate-800 dark:text-slate-200">{formData.address} ({formData.neighborhood})</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 pb-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Details</span>
                      <span className="col-span-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{formData.description || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls */}
          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6 mt-8">
            <button
              onClick={handlePrev}
              disabled={currentStep === 1}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-850 dark:text-slate-400 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-transparent text-sm font-bold transition-all"
            >
              Previous
            </button>
            {currentStep === 4 ? (
              <button
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 hover:bg-primary-hover active:scale-95 transition-all"
              >
                Submit Report
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={currentStep === 1 && !fileUploaded}
                className="px-6 py-2.5 rounded-xl bg-primary text-white hover:bg-primary-hover active:scale-95 disabled:opacity-40 disabled:hover:bg-primary text-sm font-semibold transition-all"
              >
                Continue
              </button>
            )}
          </div>
        </div>

        {/* AI Analysis Panel (1/3 width) */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900 shadow-sm space-y-6 relative overflow-hidden">
            <div className="flex items-center gap-2 text-primary font-bold">
              <Cpu className="h-5 w-5" />
              <h2 className="text-base text-slate-950 dark:text-white">AI Vision Analysis</h2>
            </div>
            
            {aiAnalyzing ? (
              <div className="flex flex-col items-center py-8 gap-4 text-center">
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Scanning Media...</p>
                  <p className="text-xs text-slate-400 mt-0.5">Detecting issue signature, category, and severity.</p>
                </div>
              </div>
            ) : aiReport ? (
              <div className="space-y-5">
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
                  <span className="text-xs font-semibold text-slate-400">Classified As</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white text-right">{aiReport.type}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
                  <span className="text-xs font-semibold text-slate-400">Estimated Severity</span>
                  <span className="inline-flex rounded-full bg-red-100 dark:bg-red-950/20 px-2.5 py-0.5 text-xs font-extrabold text-red-600 dark:text-red-400 uppercase">
                    {aiReport.severity}
                  </span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-xs font-semibold text-slate-400">Confidence Score</span>
                  <span className="text-xs font-bold text-emerald-500">{(aiReport.confidence * 100).toFixed(0)}% Match</span>
                </div>
                
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950/40 p-4 border border-slate-100 dark:border-slate-850 flex gap-3">
                  <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    AI analysis is advisory. Neighborhood verification is required to confirm municipal dispatch priorities.
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 space-y-2 text-slate-400">
                <p className="text-sm font-bold">Awaiting Media Upload</p>
                <p className="text-xs">Upload an image or video in Step 1 to trigger instant AI analysis.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
