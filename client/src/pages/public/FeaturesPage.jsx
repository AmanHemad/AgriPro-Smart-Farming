import React from 'react';
import {
  Sprout,
  ScanLine,
  BellRing,
  BotMessageSquare,
  Activity,
  LineChart,
  ArrowUpRight,
  Cpu,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturesPage = () => {
  const modules = [
    {
      id: 'crop-selection',
      num: '01',
      title: 'Intelligent Crop Selection',
      icon: Sprout,
      modelTech: 'XGBoost & Random Forest Classifier',
      problemAddressed: 'Choosing crops blindly without scientific soil suitability assessment results in low yields and wasted seed investment.',
      howItWorks: 'Evaluates Nitrogen (N), Phosphorus (P), Potassium (K), Soil pH, historical rainfall, and forecasted temperature to recommend top suited crops.',
      inputs: ['Nitrogen (N)', 'Phosphorus (P)', 'Potassium (K)', 'pH Level', 'Rainfall (mm)', 'Temperature (°C)'],
      route: '/dashboard/crop-selection',
    },
    {
      id: 'disease-detection',
      num: '02',
      title: 'Reactive Plant Disease Detection',
      icon: ScanLine,
      modelTech: 'EfficientNet Pretrained Computer Vision',
      problemAddressed: 'Physical inspection by agricultural officers is slow, expensive, and unavailable in remote rural districts.',
      howItWorks: 'Farmers snap a photo of an infected leaf. The model segments the image, identifies fungal or bacterial pathogens, and highlights confidence levels.',
      inputs: ['Leaf Photograph (JPEG/PNG)', 'Crop Type', 'Visual Symptom Description'],
      route: '/dashboard/disease-detection',
    },
    {
      id: 'preventive-alerts',
      num: '03',
      title: 'Preventive Disease Warning (Pre-symptom)',
      icon: BellRing,
      modelTech: 'LSTM Sequence Recurrent Network',
      problemAddressed: 'By the time symptoms appear visually on leaves, substantial foliar damage has already occurred.',
      howItWorks: 'Analyzes 7-day to 14-day rolling environmental conditions (humidity spikes, dew point, wet foliage hours) to calculate pathogen spore risk.',
      inputs: ['7-Day Weather History', 'Relative Humidity', 'Soil Moisture', 'Past Outbreak Patterns'],
      route: '/dashboard/preventive-alerts',
    },
    {
      id: 'disease-advisory',
      num: '04',
      title: 'AI Agentic Treatment Advisory',
      icon: BotMessageSquare,
      modelTech: 'RAG Pipeline + Multilingual NLP',
      problemAddressed: 'Scientific chemical manuals and research advisories are written in technical jargon that smallholders struggle to apply.',
      howItWorks: 'Autonomous AI agents fetch localized remedies from vetted government agronomy portals (ICAR), synthesize dosage, and translate into regional languages.',
      inputs: ['Diagnosed Disease', 'Farmer Regional Dialect', 'Farm Size (Acres)', 'Organic / Chemical Preference'],
      route: '/dashboard/disease-advisory',
    },
    {
      id: 'growth-monitoring',
      num: '05',
      title: 'Crop Growth & Yield Prediction',
      icon: Activity,
      modelTech: 'Crop Phenology Modeling & Yield Regression',
      problemAddressed: 'Inability to track phenological stages accurately causes suboptimal fertilizer top-dressing and irrigation schedules.',
      howItWorks: 'Combines sowing date, growing degree days (GDD), and field observations to guide stage-specific nutrient application and estimate quintals/acre.',
      inputs: ['Sowing Date', 'Crop Phenology Stage', 'Field Moisture Index', 'Irrigation History'],
      route: '/dashboard/growth-monitoring',
    },
    {
      id: 'market-prediction',
      num: '06',
      title: 'Market Price & Sales Forecasting',
      icon: LineChart,
      modelTech: 'ARIMA Econometric Time-Series',
      problemAddressed: 'Farmers frequently sell during glut periods immediately after harvest at low distress prices due to lack of market intelligence.',
      howItWorks: 'Analyzes seasonal mandi arrival patterns and historical commodity prices to recommend whether to sell immediately or store for higher prospective margins.',
      inputs: ['Commodity Variety', 'Local APMC Mandi Data', 'Harvest Volume (Quintals)', 'Historical Price Trends'],
      route: '/dashboard/market-prediction',
    },
  ];

  return (
    <div className="bg-agri-950 text-white min-h-screen pt-28 pb-20 px-4 sm:px-8 lg:px-16 selection:bg-neon-500 selection:text-agri-950">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/10 border border-white/15 text-neon-400">
            <Cpu className="w-3.5 h-3.5" />
            AI Pipeline Architecture
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            SIX SCIENTIFIC MODULES FOR MODERN FARMS
          </h1>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            Each module is deployed as a modular micro-pipeline within our decoupled FastAPI microservice, ensuring scalable deployment and independent model training.
          </p>
        </div>

        {/* Modules List */}
        <div className="space-y-6">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                className="bg-agri-900 border border-white/10 hover:border-neon-500/40 rounded-3xl p-6 sm:p-8 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-4 max-w-3xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-neon-400 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-neon-400 block uppercase">
                        Module {mod.num}
                      </span>
                      <h3 className="text-xl font-bold text-white">{mod.title}</h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
                    <div className="bg-black/30 p-4 rounded-2xl border border-white/10">
                      <span className="font-bold text-neon-400 uppercase tracking-wider block mb-1">
                        Agronomic Challenge
                      </span>
                      <p className="text-white/70 leading-relaxed">{mod.problemAddressed}</p>
                    </div>
                    <div className="bg-black/30 p-4 rounded-2xl border border-white/10">
                      <span className="font-bold text-neon-400 uppercase tracking-wider block mb-1">
                        AI Methodology ({mod.modelTech})
                      </span>
                      <p className="text-white/70 leading-relaxed">{mod.howItWorks}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[11px] text-white/40 mr-1">Expected Inputs:</span>
                    {mod.inputs.map((inp, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full text-[11px] bg-white/5 border border-white/10 text-white/80"
                      >
                        {inp}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 flex items-center justify-end">
                  <Link
                    to={mod.route}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-bold text-xs transition-all shadow-lg"
                  >
                    <span>Inspect Module</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;
