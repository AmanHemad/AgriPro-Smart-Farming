import React from 'react';
import { Activity } from 'lucide-react';
import PlaceholderState from '../../components/common/PlaceholderState';

const GrowthMonitoring = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-neon-400 mb-2">
          <Activity className="w-3.5 h-3.5" />
          Module 05 • Phenological In-Season Tracking
        </div>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          Crop Growth & Phenology Monitoring
        </h1>
        <p className="text-xs text-white/60">
          Track biological development stages from sowing to flowering and maturity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Phenology Status Card in Dark Theme */}
        <div className="lg:col-span-5 bg-agri-900 rounded-3xl border border-white/10 p-7 shadow-2xl space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-4">
            Current Crop Phenology
          </h2>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-white/60">Sowing Date:</span>
              <span className="font-mono font-bold text-white">September 28, 2026</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-white/60">Days Since Sowing (DSS):</span>
              <span className="font-mono font-bold text-white">42 Days</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-neon-400 font-bold">Current Phase:</span>
              <span className="font-bold text-white">Active Vegetative Tillering</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-white/60">Recommended Action:</span>
              <span className="font-semibold text-white">Urea Top Dressing & Moisture Level</span>
            </div>
          </div>
        </div>

        {/* Placeholder State in Dark Theme */}
        <div className="lg:col-span-7">
          <PlaceholderState
            title="Crop Growth Analytics Pipeline Ready"
            description="This feature will be available after model integration. Biological growth curve models and Normalized Difference Vegetation Index (NDVI) monitoring will activate in this view."
            featureTag="Phase: Pending Model Integration"
            modelArchitecture="Growing Degree Days (GDD) & Crop Phenology Regression"
            inputsExpected={['Sowing Date', 'Daily Min/Max Temperature', 'Irrigation Timing', 'Soil N-P-K Levels']}
            actionText="Back to Dashboard"
            actionLink="/dashboard"
            icon={Activity}
          />
        </div>
      </div>
    </div>
  );
};

export default GrowthMonitoring;
