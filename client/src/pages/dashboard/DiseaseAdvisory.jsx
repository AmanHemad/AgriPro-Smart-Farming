import React, { useState } from 'react';
import { BotMessageSquare, Languages, BookOpen, Send } from 'lucide-react';
import PlaceholderState from '../../components/common/PlaceholderState';

const DiseaseAdvisory = () => {
  const [selectedLang, setSelectedLang] = useState('te');
  const [treatmentPreference, setTreatmentPreference] = useState('organic');

  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-neon-400 mb-2">
          <BotMessageSquare className="w-3.5 h-3.5" />
          Module 04 • Autonomous Agronomy Agent
        </div>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          AI Agentic Disease Advisory & RAG
        </h1>
        <p className="text-xs text-white/60">
          Autonomous AI agents retrieve verified remedies from research guidelines and translate into regional Indian languages.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Agent Controls in Dark Theme */}
        <div className="lg:col-span-5 bg-agri-900 rounded-3xl border border-white/10 p-7 shadow-2xl space-y-5">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Advisory Context & Preferences</h2>
            <p className="text-xs text-white/50">
              Customize language dialects and remediation methodology.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-neon-400" />
                Target Regional Language
              </label>
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-500"
              >
                <option value="te" className="bg-agri-950 text-white">Telugu (తెలుగు)</option>
                <option value="hi" className="bg-agri-950 text-white">Hindi (हिन्दी)</option>
                <option value="ta" className="bg-agri-950 text-white">Tamil (தமிழ்)</option>
                <option value="mr" className="bg-agri-950 text-white">Marathi (मराठी)</option>
                <option value="kn" className="bg-agri-950 text-white">Kannada (ಕನ್ನಡ)</option>
                <option value="en" className="bg-agri-950 text-white">English</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-neon-400" />
                Remedy Preference
              </label>
              <select
                value={treatmentPreference}
                onChange={(e) => setTreatmentPreference(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-500"
              >
                <option value="organic" className="bg-agri-950 text-white">Organic & Bio-Control (Neem oil, Trichoderma)</option>
                <option value="chemical" className="bg-agri-950 text-white">Targeted Chemical Treatment (Approved Fungicides)</option>
                <option value="integrated" className="bg-agri-950 text-white">Integrated Pest Management (IPM Combined)</option>
              </select>
            </div>

            <div className="pt-2">
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                Ask Specific Treatment Question
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. What is the dosage of copper oxychloride for 1 acre?"
                  className="w-full pl-4 pr-12 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-neon-500 placeholder-white/30"
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 w-8 h-8 rounded-xl bg-neon-500 text-agri-950 flex items-center justify-center font-bold hover:bg-neon-400"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Placeholder State in Dark Theme */}
        <div className="lg:col-span-7">
          <PlaceholderState
            title="Agentic RAG Pipeline Ready"
            description="This feature will be available after model integration. The LangChain / Gemini RAG agent will query the verified ICAR/agri-portal knowledge base and synthesize regional agronomic instructions."
            featureTag="Phase: Pending Agentic RAG Integration"
            modelArchitecture="Retrieval-Augmented Generation (RAG) + Multilingual NLP Translation"
            inputsExpected={['Diagnosed Disease Vector', 'Farmer Dialect Code', 'Land Acreage', 'Remedy Approach']}
            actionText="Back to Dashboard"
            actionLink="/dashboard"
            icon={BotMessageSquare}
          />
        </div>
      </div>
    </div>
  );
};

export default DiseaseAdvisory;
