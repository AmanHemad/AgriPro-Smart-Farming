import React from 'react';
import { Layers, Construction, ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const PlaceholderState = ({
  title,
  description,
  featureTag = 'Feature In Roadmap',
  modelArchitecture = 'Dedicated ML / Deep Learning Pipeline',
  inputsExpected = [],
  actionText = 'Return to Overview',
  actionLink = '/dashboard',
  icon: Icon = Construction,
}) => {
  return (
    <div className="bg-agri-900 rounded-3xl border border-white/10 p-8 shadow-2xl">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-black/40 border border-white/15 text-neon-400 mx-auto">
          <Icon className="w-8 h-8" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/15 text-neon-400">
          <Sparkles className="w-3.5 h-3.5" />
          {featureTag}
        </div>

        <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
          {title}
        </h2>

        <p className="text-white/70 text-sm leading-relaxed max-w-xl mx-auto">
          {description ||
            'This feature will be activated incrementally during its dedicated model integration phase.'}
        </p>

        <div className="bg-black/40 border border-white/10 rounded-2xl p-6 text-left">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neon-400 mb-4">
            <Layers className="w-4 h-4" />
            Technical Architecture Specifications
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="bg-agri-950 p-3.5 rounded-xl border border-white/10">
              <span className="text-[11px] text-white/40 block font-mono">Target Model Architecture</span>
              <span className="font-bold text-white text-xs">{modelArchitecture}</span>
            </div>
            <div className="bg-agri-950 p-3.5 rounded-xl border border-white/10">
              <span className="text-[11px] text-white/40 block font-mono">Execution Mode</span>
              <span className="font-bold text-white text-xs">FastAPI Python Microservice (Port 8000)</span>
            </div>
          </div>

          {inputsExpected.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <span className="text-[11px] text-white/40 block mb-2 font-mono">Required Agricultural Ingestion Inputs:</span>
              <div className="flex flex-wrap gap-2">
                {inputsExpected.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/10 text-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to={actionLink}
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-extrabold text-xs sm:text-sm transition-all shadow-xl active:scale-95"
          >
            <span>{actionText}</span>
            <div className="w-5 h-5 rounded-full bg-agri-950 text-neon-500 flex items-center justify-center">
              <ArrowUpRight className="w-3 h-3 stroke-[3]" />
            </div>
          </Link>
          <div className="inline-flex items-center gap-1.5 text-xs text-white/60">
            <ShieldCheck className="w-4 h-4 text-neon-400" />
            Model Pipeline Ready for Weights
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderState;
