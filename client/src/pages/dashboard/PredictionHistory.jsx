import React from 'react';
import { History, Search } from 'lucide-react';

const PredictionHistory = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black uppercase text-white tracking-tight">
            Advisory & Prediction History
          </h1>
          <p className="text-xs text-white/60">
            Log of all historical crop queries, disease scans, and market price evaluations.
          </p>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search prediction logs..."
            className="pl-9 pr-4 py-2.5 rounded-2xl bg-agri-900 border border-white/15 text-xs text-white placeholder-white/30 focus:outline-none focus:border-neon-500 w-64"
          />
          <Search className="w-4 h-4 text-white/40 absolute left-3 top-3" />
        </div>
      </div>

      <div className="bg-agri-900 rounded-3xl border border-white/10 shadow-2xl overflow-hidden p-12 text-center max-w-lg mx-auto space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-black/40 border border-white/10 text-neon-400 flex items-center justify-center mx-auto">
          <History className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-bold text-white uppercase tracking-wider">No predictions recorded yet</h3>
        <p className="text-xs text-white/60 leading-relaxed">
          Historical predictions will automatically appear here once model inference is executed through the Crop Selection, Disease Detection, or Market Forecast modules.
        </p>
        <div className="pt-2">
          <span className="inline-block text-[11px] font-mono font-bold text-neon-400 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
            MongoDB Schema Ready: PredictionHistory
          </span>
        </div>
      </div>
    </div>
  );
};

export default PredictionHistory;
