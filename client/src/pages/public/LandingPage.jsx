import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Sprout,
  ScanLine,
  BellRing,
  BotMessageSquare,
  Activity,
  LineChart,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

const LandingPage = () => {
  // Agricultural & Technology Partner Strip
  const partners = [
    { name: 'ICAR Agricoop', icon: '🌾' },
    { name: 'Agmarknet Mandis', icon: '📈' },
    { name: 'Digital Agriculture Mission', icon: '❖' },
    { name: 'OpenWeatherMap API', icon: '☁' },
    { name: 'PyTorch Deep Learning', icon: '🔥' },
    { name: 'FastAPI Microservices', icon: '⚡' },
    { name: 'MongoDB Cloud', icon: '🍃' },
    { name: 'Soil Health Card', icon: '✦' },
  ];

  // Six Core Scientific Modules of AgriPro
  const features = [
    {
      id: 'crop-selection',
      num: '01',
      title: 'Intelligent Crop Selection',
      desc: 'Recommends optimal, high-yield crop varieties tailored to soil N-P-K, pH levels, and regional climate forecasts using Gradient Boosting algorithms.',
      model: 'XGBoost / Random Forest',
      icon: Sprout,
      link: '/dashboard/crop-selection',
      badge: 'Pre-Sowing Phase',
    },
    {
      id: 'disease-detection',
      num: '02',
      title: 'Plant Leaf Disease Detection',
      desc: 'Instant diagnostic computer vision from foliar leaf photographs, detecting bacterial, viral, and fungal blights with high precision.',
      model: 'EfficientNet / CNN',
      icon: ScanLine,
      link: '/dashboard/disease-detection',
      badge: 'Reactive Pathology',
    },
    {
      id: 'preventive-alerts',
      num: '03',
      title: 'Preventive Disease Early Warning',
      desc: 'Assesses multi-day humidity spikes and foliar wetness hours to alert farmers of pathogen incubation before visual leaf symptoms emerge.',
      model: 'LSTM Recurrent Sequence Net',
      icon: BellRing,
      link: '/dashboard/preventive-alerts',
      badge: 'Pre-Symptom Shield',
    },
    {
      id: 'disease-advisory',
      num: '04',
      title: 'AI Agentic Treatment Advisory',
      desc: 'Autonomous AI agents retrieve verified remedies from trusted agronomy research guidelines and translate them into regional dialects (Telugu, Hindi).',
      model: 'RAG Pipeline + Multilingual NLP',
      icon: BotMessageSquare,
      link: '/dashboard/disease-advisory',
      badge: 'Autonomous Agent',
    },
    {
      id: 'growth-monitoring',
      num: '05',
      title: 'Growth & Yield Monitoring',
      desc: 'Monitors crop phenology stages and Growing Degree Days (GDD) to optimize fertilizer top-dressing and project harvest yields per acre.',
      model: 'Phenological Regression Model',
      icon: Activity,
      link: '/dashboard/growth-monitoring',
      badge: 'In-Season Monitoring',
    },
    {
      id: 'market-prediction',
      num: '06',
      title: 'Market Price & Sales Forecasting',
      desc: 'Time-series econometric modeling analyzing seasonal APMC mandi arrival patterns to identify optimal harvest sales windows and pricing.',
      model: 'ARIMA Econometric Forecasting',
      icon: LineChart,
      link: '/dashboard/market-prediction',
      badge: 'Harvest Monetization',
    },
  ];

  return (
    <div className="bg-agri-950 text-white selection:bg-neon-500 selection:text-agri-950">
      {/* =========================================================================
          HERO SECTION
          High-resolution background: Watering Lush Green Crop Rows.png
          AgriPro Project Content: Smart Crop Advisory for Small & Marginal Farmers
          ========================================================================= */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-start overflow-hidden pt-24 sm:pt-28 pb-16 px-4 sm:px-8 lg:px-16">
        {/* Full-bleed background: The requested Watering Lush Green Crop Rows image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/watering-lush-green-crop-rows.png"
            alt="Farmer watering lush green crop rows"
            className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.08]"
          />
          {/* Subtle gradient overlays to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-agri-950 via-transparent to-black/30" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-3xl ml-0 lg:ml-8 space-y-6 sm:space-y-7 animate-in fade-in slide-in-from-bottom-6 duration-700">
          {/* Project Focus Pill */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-black/45 backdrop-blur-md border border-white/20 text-white shadow-xl">
            <Sparkles className="w-4 h-4 text-neon-400" />
            <span>Smart Crop Advisory System</span>
            <span className="text-white/40">•</span>
            <span className="text-neon-400 font-bold">Small & Marginal Farmers</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] drop-shadow-md">
            Grow the Future with{' '}
            <span className="text-white">Intelligent Agriculture</span>
          </h1>

          {/* Subtitle with AgriPro Core Value Proposition */}
          <p className="text-sm sm:text-base lg:text-lg text-white/90 max-w-xl font-normal leading-relaxed drop-shadow">
            Empowering small and marginal farmers with AI-driven crop recommendation, pre-symptom disease warnings, foliar leaf diagnostics, and market price forecasting.
          </p>

          {/* Neon Pill Action Buttons with (↗) */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="#features"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-extrabold text-sm sm:text-base transition-all duration-300 shadow-2xl hover:shadow-neon-500/25 active:scale-95"
            >
              <span>Explore Features</span>
              <div className="w-7 h-7 rounded-full bg-agri-950 text-neon-500 flex items-center justify-center transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight className="w-4 h-4 stroke-[3]" />
              </div>
            </a>

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-all"
            >
              Launch Farmer Portal
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: INNOVATING THE FUTURE OF SMART AGRICULTURE
          Deep Forest Green Background (#071d12), Partner Bar, Dual Cards & Real Metrics
          ========================================================================= */}
      <section className="bg-agri-900 border-t border-white/10 pt-10 sm:pt-14 pb-20 sm:pb-28 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Top Logo / Partner Marquee Bar */}
          <div className="pb-10 border-b border-white/10 flex flex-wrap items-center justify-between gap-6 sm:gap-10 text-white/60">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider hover:text-white transition-colors"
              >
                <span className="text-neon-400">{partner.icon}</span>
                <span>{partner.name}</span>
              </div>
            ))}
          </div>

          {/* Main Layout Grid */}
          <div className="space-y-12">
            {/* Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.08]">
                  INNOVATING THE FUTURE OF AGRICULTURE
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pl-6">
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  AgriPro combines cutting-edge machine learning and agricultural domain expertise to help farmers grow smarter, protect yields early, and maximize profit margins.
                </p>
              </div>
            </div>

            {/* Content Row: Dual Portrait Cards on Left, Bold Metrics on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Two Vertical Portrait Cards with Rounded Corners */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {/* Portrait Card 1: Watering Lush Green Crop Rows */}
                <div className="group relative h-80 sm:h-96 rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-agri-850">
                  <img
                    src="/images/watering-lush-green-crop-rows.png"
                    alt="Precision crop rows with agricultural workers"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-agri-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-xs text-white/90">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-neon-400 font-bold text-[11px] uppercase tracking-wider inline-block mb-2">
                      Foliar Diagnostics
                    </span>
                    <p className="font-semibold text-white text-sm">Computer Vision Leaf Pathology</p>
                  </div>
                </div>

                {/* Portrait Card 2: Aerial Crop Rows */}
                <div className="group relative h-80 sm:h-96 rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-agri-850">
                  <img
                    src="/images/cards-bg.jpg"
                    alt="Aerial view of lush green agricultural furrows"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                    onError={(e) => {
                      e.target.src = '/images/watering-lush-green-crop-rows.png';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-agri-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-xs text-white/90">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-neon-400 font-bold text-[11px] uppercase tracking-wider inline-block mb-2">
                      Precision Ingestion
                    </span>
                    <p className="font-semibold text-white text-sm">Weather Station & Mandi Feeds</p>
                  </div>
                </div>
              </div>

              {/* Right: Stacked Numeric Statistics for AgriPro */}
              <div className="lg:col-span-5 lg:pl-8 space-y-10 sm:space-y-12">
                {/* Metric 1 */}
                <div className="space-y-2 border-b border-white/10 pb-8">
                  <div className="text-5xl sm:text-6xl font-bold tracking-tight text-white font-mono">
                    86%
                  </div>
                  <h3 className="text-lg font-bold text-white">Smallholder Focus</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Engineered specifically for India's small and marginal farming communities operating sub-2-hectare holdings.
                  </p>
                </div>

                {/* Metric 2 */}
                <div className="space-y-2 border-b border-white/10 pb-8">
                  <div className="text-5xl sm:text-6xl font-bold tracking-tight text-white font-mono">
                    6
                  </div>
                  <h3 className="text-lg font-bold text-white">Precision AI Modules</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    End-to-end guidance from pre-sowing soil selection and early warning to post-harvest market sales.
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="space-y-2">
                  <div className="text-5xl sm:text-6xl font-bold tracking-tight text-neon-400 font-mono">
                    100%
                  </div>
                  <h3 className="text-lg font-bold text-white">Data-Driven Advisory</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Fuses real-time climate telemetry, Soil Health Card metrics, and APMC mandi commodities rates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: FEATURES & INTERACTIVE MONITORING MODULES
          Allows farmers to directly monitor and launch every capability
          ========================================================================= */}
      <section id="features" className="bg-agri-950 py-20 sm:py-28 px-4 sm:px-8 lg:px-16 border-t border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-neon-400 block mb-2">
                Interactive Advisory Features
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
                MONITOR & MANAGE YOUR CROPS
              </h2>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-neon-400 hover:text-neon-300 transition-colors"
            >
              <span>Open All In Dashboard</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="group bg-agri-900 border border-white/10 hover:border-neon-500/50 rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-neon-400 group-hover:bg-neon-500 group-hover:text-agri-950 transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neon-400">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-neon-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-mono text-white/50">{item.model}</span>
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 group-hover:bg-neon-500 group-hover:text-agri-950 text-white text-xs font-bold transition-all"
                    >
                      <span>Use Module</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: FINAL CALL TO ACTION BANNER
          ========================================================================= */}
      <section className="bg-agri-900 border-t border-white/10 py-20 px-4 sm:px-8 lg:px-16">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-agri-850 to-agri-800 border border-white/15 p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold text-neon-400 border border-white/15">
            Agricultural Intelligence Made Accessible
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            Start Your Smart Crop Advisory Today
          </h2>

          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
            Register your farm to receive precision fertilizer guidance, pre-symptom pathogen alerts, and mandi market price forecasts.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-neon-500 hover:bg-neon-400 text-agri-950 font-extrabold text-sm sm:text-base shadow-2xl transition-all"
            >
              <span>Access Farmer Portal</span>
              <div className="w-6 h-6 rounded-full bg-agri-950 text-neon-500 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
              </div>
            </Link>
            <Link
              to="/about"
              className="px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/20 transition-all"
            >
              Project Documentation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
