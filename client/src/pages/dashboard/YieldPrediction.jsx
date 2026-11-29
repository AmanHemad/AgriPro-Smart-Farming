import React from 'react';
import { TrendingUp } from 'lucide-react';
import PlaceholderState from '../../components/common/PlaceholderState';

const YieldPrediction = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-neon-400 mb-2">
          <TrendingUp className="w-3.5 h-3.5" />
          Module 06 • Harvest Productivity Forecasting
        </div>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          Yield Prediction & Harvest Estimation
        </h1>
        <p className="text-xs text-white/60">
          Calculate expected harvest volume (Quintals / Acre) based on season inputs and health indices.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-agri-900 rounded-3xl border border-white/10 p-7 shadow-2xl space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-4">
            Harvest Factors
          </h2>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <span className="text-white/60">Cultivated Area:</span>
              <span className="font-mono font-bold text-white">3.5 Acres</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <span className="text-white/60">Crop Cultivar:</span>
              <span className="font-bold text-white">BPT 5204 (Samba Mahsuri)</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <span className="text-white/60">Benchmark Regional Average:</span>
              <span className="font-mono font-bold text-neon-400">22 - 25 Qtl / Acre</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <PlaceholderState
            title="Yield Estimation Model Ready"
            description="This feature will be available after model integration. The regression model fusing historical crop yields, weather history, and fertilization inputs will be deployed in the ML service."
            featureTag="Phase: Pending Model Integration"
            modelArchitecture="Multi-variable Polynomial Regression / Random Forest Regressor"
            inputsExpected={['Acreage', 'Fertilizer Application Quantities', 'Seasonal Rainfall', 'Soil Organic Carbon']}
            actionText="Back to Dashboard"
            actionLink="/dashboard"
            icon={TrendingUp}
          />
        </div>
      </div>
    </div>
  );
};

export default YieldPrediction;
