import React, { useState } from 'react';
import { Sprout, Play, Info } from 'lucide-react';
import PlaceholderState from '../../components/common/PlaceholderState';

const CropSelection = () => {
  const [formData, setFormData] = useState({
    nitrogen: 90,
    phosphorus: 42,
    potassium: 43,
    temperature: 24.5,
    humidity: 78.2,
    ph: 6.5,
    rainfall: 182.4,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-neon-400 mb-2">
          <Sprout className="w-3.5 h-3.5" />
          Module 01 • Pre-Sowing Phase
        </div>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          Intelligent Crop Selection
        </h1>
        <p className="text-xs text-white/60">
          Recommend optimal crops tailored to soil chemical composition, climate parameters, and market demand.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Parameters Form in Dark Theme */}
        <div className="lg:col-span-5 bg-agri-900 rounded-3xl border border-white/10 p-7 shadow-2xl space-y-5">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Soil & Climate Parameters</h2>
            <p className="text-xs text-white/50">
              Values automatically prefilled from your Farm Profile and meteorological station.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-mono text-white/70 mb-1">Nitrogen (N)</label>
                <input
                  type="number"
                  value={formData.nitrogen}
                  onChange={(e) => setFormData({ ...formData, nitrogen: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-neon-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-white/70 mb-1">Phosphorus (P)</label>
                <input
                  type="number"
                  value={formData.phosphorus}
                  onChange={(e) => setFormData({ ...formData, phosphorus: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-neon-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-white/70 mb-1">Potassium (K)</label>
                <input
                  type="number"
                  value={formData.potassium}
                  onChange={(e) => setFormData({ ...formData, potassium: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-neon-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono text-white/70 mb-1">Temperature (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.temperature}
                  onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-neon-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-white/70 mb-1">Humidity (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.humidity}
                  onChange={(e) => setFormData({ ...formData, humidity: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-neon-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono text-white/70 mb-1">Soil pH Level</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.ph}
                  onChange={(e) => setFormData({ ...formData, ph: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-neon-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-white/70 mb-1">Rainfall (mm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.rainfall}
                  onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-neon-500 font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-extrabold text-xs shadow-xl transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-agri-950" />
              <span>Generate Recommendation</span>
            </button>
          </form>

          <div className="p-4 bg-black/40 border border-white/10 rounded-2xl text-[11px] text-white/60 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-neon-400 shrink-0 mt-0.5" />
            <span>Targeting 22 crop classes (Rice, Maize, Chickpea, Cotton, Sugarcane, etc.).</span>
          </div>
        </div>

        {/* Prediction Results / Meaningful Empty State in Dark Theme */}
        <div className="lg:col-span-7">
          <PlaceholderState
            title="Crop Recommendation Pipeline Ready"
            description="This feature will be available after model integration. The inference endpoint will query the Python microservice (POST /api/v1/crop/predict) once the trained XGBoost / Random Forest classifier weights are provided."
            featureTag="Phase: Pending Model Integration"
            modelArchitecture="XGBoost Classifier / Scikit-learn Ensemble"
            inputsExpected={['Nitrogen (N)', 'Phosphorus (P)', 'Potassium (K)', 'pH Level', 'Rainfall', 'Temperature', 'Humidity']}
            actionText="Check Microservice Status"
            actionLink="/dashboard"
            icon={Sprout}
          />
        </div>
      </div>
    </div>
  );
};

export default CropSelection;
