import React from 'react';
import { Target, CheckCircle2, BookOpen, UserCheck } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-agri-950 text-white min-h-screen pt-28 pb-20 px-4 sm:px-8 lg:px-16 selection:bg-neon-500 selection:text-agri-950">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/10 border border-white/15 text-neon-400">
            <UserCheck className="w-3.5 h-3.5" />
            Project Background & Mission
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            EMPOWERING SMALL & MARGINAL FARMERS
          </h1>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            Over 86% of farmers in India belong to the small and marginal category, holding less than two hectares of agricultural land. AgriPro bridges the technological divide by delivering enterprise-grade agronomic intelligence straight into their hands.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-agri-900 border border-white/10 rounded-3xl p-7 space-y-3">
            <span className="text-xs font-mono text-neon-400 block uppercase tracking-wider">01 • The Problem</span>
            <h3 className="text-xl font-bold text-white">Resource Disparity</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Unpredictable monsoon variations, depleted soil micronutrients, lack of localized disease management advisory, and high post-harvest market volatility.
            </p>
          </div>

          <div className="bg-agri-900 border border-white/10 rounded-3xl p-7 space-y-3">
            <span className="text-xs font-mono text-neon-400 block uppercase tracking-wider">02 • The Innovation</span>
            <h3 className="text-xl font-bold text-white">Full-Lifecycle AI</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              A comprehensive multi-tiered AI platform that handles early pre-symptom risk prediction, reactive leaf diagnosis, multilingual AI agent advice, and mandi price forecasting.
            </p>
          </div>

          <div className="bg-agri-900 border border-white/10 rounded-3xl p-7 space-y-3">
            <span className="text-xs font-mono text-neon-400 block uppercase tracking-wider">03 • Project Execution</span>
            <h3 className="text-xl font-bold text-white">Major Project Implementation</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Independently architected and engineered as an end-to-end full-stack MERN platform with a decoupled Python FastAPI microservice for precision machine learning inference.
            </p>
          </div>
        </div>

        {/* Research Foundation */}
        <div className="bg-agri-900 border border-white/10 rounded-3xl p-8 sm:p-10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-neon-400 font-bold text-sm uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              Scientific & Machine Learning Foundation
            </div>
            <span className="text-xs font-mono text-white/50">Peer-Reviewed Architectures</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-1">
              <span className="font-bold text-white text-sm block">XGBoost & Random Forest for Crop Selection</span>
              <p className="text-xs text-white/60">Chen & Guestrin gradient boosting architecture applied to multi-attribute soil-climate classification.</p>
            </div>
            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-1">
              <span className="font-bold text-white text-sm block">LSTM Sequence Models for Disease Forecasting</span>
              <p className="text-xs text-white/60">Hochreiter & Schmidhuber recurrent networks for tracking cumulative temperature-humidity pathogen incubation thresholds.</p>
            </div>
            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-1">
              <span className="font-bold text-white text-sm block">EfficientNet for Foliar Computer Vision</span>
              <p className="text-xs text-white/60">Compound scaling CNN architecture providing high accuracy leaf diagnosis on mobile and low-latency inference.</p>
            </div>
            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-1">
              <span className="font-bold text-white text-sm block">Box-Jenkins ARIMA Time-Series for Mandi Rates</span>
              <p className="text-xs text-white/60">Auto-regressive integrated moving average modeling for agricultural commodity seasonality and price forecasting.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
