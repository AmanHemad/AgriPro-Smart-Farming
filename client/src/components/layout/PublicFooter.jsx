import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const PublicFooter = () => {
  return (
    <footer className="bg-agri-950 text-white/70 border-t border-white/10 pt-16 pb-12 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-1 space-y-4">
            <span className="text-2xl font-black tracking-wider text-white uppercase block">
              AGRI<span className="text-neon-500">PRO</span>
            </span>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
              Empowering small and marginal farmers with data-driven agronomy, proactive disease protection, and fair market price forecasting.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-neon-400">
              AgriPro • Major Project Implementation
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Platform
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className="hover:text-neon-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-neon-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-neon-400 transition-colors">
                  Features & AI Models
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-neon-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* AI Advisory Modules */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              AI Advisory
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/dashboard/crop-selection" className="hover:text-neon-400 transition-colors">
                  Crop Selection (XGBoost)
                </Link>
              </li>
              <li>
                <Link to="/dashboard/disease-detection" className="hover:text-neon-400 transition-colors">
                  Leaf Pathology (EfficientNet)
                </Link>
              </li>
              <li>
                <Link to="/dashboard/preventive-alerts" className="hover:text-neon-400 transition-colors">
                  Preventive Warning (LSTM)
                </Link>
              </li>
              <li>
                <Link to="/dashboard/disease-advisory" className="hover:text-neon-400 transition-colors">
                  Agentic RAG Remediation
                </Link>
              </li>
              <li>
                <Link to="/dashboard/market-prediction" className="hover:text-neon-400 transition-colors">
                  Mandi Price Forecast (ARIMA)
                </Link>
              </li>
            </ul>
          </div>

          {/* Portal Access */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-2">
              Farmer Portal
            </h4>
            <p className="text-xs text-white/60">
              Direct access to the farmer dashboard and plot analytics workspace.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-bold text-xs shadow-lg transition-all"
            >
              <span>Launch Dashboard</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} AgriPro. Smart Crop Advisory System.</p>
          <div className="flex items-center gap-4">
            <span className="text-white/40">MERN Stack + FastAPI Microservice</span>
            <span className="text-neon-400/80 font-mono text-[11px]">v1.2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
