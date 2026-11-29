import React from 'react';
import { LineChart, Info } from 'lucide-react';
import PlaceholderState from '../../components/common/PlaceholderState';

const MarketPrediction = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-neon-400 mb-2">
          <LineChart className="w-3.5 h-3.5" />
          Module 07 • Econometric Market Intelligence
        </div>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          Market Price & Sales Prediction
        </h1>
        <p className="text-xs text-white/60">
          ARIMA time-series forecasting for APMC mandi rates to optimize harvest dispatch timing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Mandi Selection Card in Dark Theme */}
        <div className="lg:col-span-5 bg-agri-900 rounded-3xl border border-white/10 p-7 shadow-2xl space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-4">
            APMC Mandi Benchmark
          </h2>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <span className="text-white/60">Target Mandi:</span>
              <span className="font-bold text-white">Regional APMC Market Yard</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <span className="text-white/60">Current Modal Price:</span>
              <span className="font-mono font-bold text-neon-400 text-sm">₹ 2,240 / Quintal</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <span className="text-white/60">Historical Seasonality:</span>
              <span className="font-semibold text-neon-400">Prices rise post-harvest (+8-12%)</span>
            </div>
          </div>

          <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-xs text-amber-300 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block">Sales Timing Strategy:</span>
              Prevents smallholders from selling in glut periods by providing forecasted weekly price corridors.
            </div>
          </div>
        </div>

        {/* Placeholder State in Dark Theme */}
        <div className="lg:col-span-7">
          <PlaceholderState
            title="ARIMA Price Time-Series Engine Ready"
            description="This feature will be available after model integration. The econometric ARIMA / SARIMA model trained on Agmarknet commodity arrival rates and price history will be deployed in the ML service."
            featureTag="Phase: Pending Model Integration"
            modelArchitecture="Box-Jenkins Auto-Regressive Integrated Moving Average (ARIMA)"
            inputsExpected={['Commodity Crop Code', 'Target APMC Mandi ID', 'Expected Harvest Quantity', 'Storage Feasibility']}
            actionText="Back to Dashboard"
            actionLink="/dashboard"
            icon={LineChart}
          />
        </div>
      </div>
    </div>
  );
};

export default MarketPrediction;
