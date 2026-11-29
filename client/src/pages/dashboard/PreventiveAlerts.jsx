import React from 'react';
import { BellRing, ShieldAlert, CloudRain, Thermometer, Info } from 'lucide-react';
import PlaceholderState from '../../components/common/PlaceholderState';

const PreventiveAlerts = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-neon-400 mb-2">
          <BellRing className="w-3.5 h-3.5" />
          Module 03 • Pre-Symptom Early Warning
        </div>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          Preventive Crop Disease Alerts
        </h1>
        <p className="text-xs text-white/60">
          Evaluates multi-day environmental sequences to warn farmers before fungal or bacterial outbreaks manifest.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sensor & Climate Ingestion Card in Dark Theme */}
        <div className="lg:col-span-5 bg-agri-900 rounded-3xl border border-white/10 p-7 shadow-2xl space-y-5">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Sequence Risk Indicators</h2>
            <p className="text-xs text-white/50">
              Aggregated from local weather stations and forecast models.
            </p>
          </div>

          <div className="space-y-3.5">
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CloudRain className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-medium text-white/80">Consecutive Wet Foliage Hours</span>
              </div>
              <span className="text-xs font-mono font-bold text-white">14.2 Hours</span>
            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Thermometer className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-medium text-white/80">Night Temperature Range</span>
              </div>
              <span className="text-xs font-mono font-bold text-white">22°C – 26°C</span>
            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-4 h-4 text-neon-400" />
                <span className="text-xs font-medium text-white/80">Historical Blast / Blight Index</span>
              </div>
              <span className="text-xs font-mono font-bold text-neon-400">Moderate Alert</span>
            </div>
          </div>

          <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-xs text-amber-300 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block">Preventive Concept:</span>
              Unlike reactive computer vision which requires visible damage, this module acts as a proactive shield against crop destruction.
            </div>
          </div>
        </div>

        {/* Placeholder State */}
        <div className="lg:col-span-7">
          <PlaceholderState
            title="LSTM Sequence Warning System Ready"
            description="This feature will be available after model integration. The recurrent LSTM architecture will ingest sliding 7-day to 14-day weather sequences once the trained sequence model is deployed in the ML microservice."
            featureTag="Phase: Pending Model Integration"
            modelArchitecture="LSTM (Long Short-Term Memory) Sequence Recurrent Neural Network"
            inputsExpected={['7-Day Rolling Humidity', 'Foliar Wetness Duration', 'Temperature Differential', 'Crop Growth Stage']}
            actionText="Back to Dashboard"
            actionLink="/dashboard"
            icon={BellRing}
          />
        </div>
      </div>
    </div>
  );
};

export default PreventiveAlerts;
