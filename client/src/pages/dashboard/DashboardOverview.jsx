import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sprout,
  ScanLine,
  BellRing,
  BotMessageSquare,
  LineChart,
  CloudSun,
  Droplets,
  Wind,
  Thermometer,
  ArrowUpRight,
  Sparkles,
  Info,
  MapPin,
  Layers,
  Compass,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import StatCard from '../../components/common/StatCard';
import { useAuth } from '../../context/AuthContext';

const sampleWeatherData = [
  { day: 'Mon', temp: 28, humidity: 65 },
  { day: 'Tue', temp: 29, humidity: 68 },
  { day: 'Wed', temp: 31, humidity: 62 },
  { day: 'Thu', temp: 27, humidity: 75 },
  { day: 'Fri', temp: 26, humidity: 80 },
  { day: 'Sat', temp: 28, humidity: 70 },
  { day: 'Sun', temp: 30, humidity: 64 },
];

const DashboardOverview = () => {
  const { user, farm } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner in Dark Theme */}
      <div className="bg-gradient-to-r from-agri-900 to-agri-850 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-neon-400">
            <Sparkles className="w-3.5 h-3.5" />
            AgriPro Advisory Hub
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Welcome back, {user?.name || 'Farmer Demo'}
          </h1>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
            {farm?.farmName || 'Primary Farm'} • {farm?.totalAreaAcres || '3.5'} Acres • {farm?.soilType || 'Loamy'} Soil. Access crop recommendations, disease diagnostics, and mandi trends below.
          </p>
        </div>

        <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 opacity-10 pointer-events-none">
          <Sprout className="w-64 h-64 text-neon-400" />
        </div>
      </div>

      {/* Weather Summary Card */}
      <div className="bg-agri-900 rounded-3xl border border-white/10 p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-white/10 gap-2">
          <div className="flex items-center gap-2">
            <CloudSun className="w-5 h-5 text-amber-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Localized Agro-Meteorological Telemetry
            </h2>
          </div>
          <span className="text-xs text-white/50 flex items-center gap-1 font-mono">
            <MapPin className="w-3.5 h-3.5 text-neon-400" />
            {user?.location?.district ? `${user.location.district}, ${user.location.state}` : 'Active Station'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-400 flex items-center justify-center shrink-0">
              <Thermometer className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-white/50 block font-mono">Temperature</span>
              <span className="text-lg font-bold text-white font-mono">28.4 °C</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/20 text-sky-400 flex items-center justify-center shrink-0">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-white/50 block font-mono">Humidity</span>
              <span className="text-lg font-bold text-white font-mono">68 %</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-400/10 border border-neon-400/20 text-neon-400 flex items-center justify-center shrink-0">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-white/50 block font-mono">Wind Speed</span>
              <span className="text-lg font-bold text-white font-mono">12 km/h</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-white/50 block font-mono">Soil Moisture</span>
              <span className="text-lg font-bold text-white font-mono">34% (Optimal)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Farm Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Farm Land"
          value={`${farm?.totalAreaAcres || '3.5'} Acres`}
          subtext={`${farm?.soilType || 'Loamy'} Soil Classification`}
          icon={Compass}
          badgeText="Verified"
        />
        <StatCard
          title="Active Crop Cycle"
          value={farm?.currentCrops?.[0]?.cropName || 'Rice (Paddy)'}
          subtext="Vegetative Tillering Stage"
          icon={Sprout}
          badgeText="Active"
        />
        <StatCard
          title="Preventive Risk"
          value="Low Risk"
          subtext="LSTM Spore Incubation Thresholds"
          icon={BellRing}
          badgeText="Normal"
        />
        <StatCard
          title="Mandi Benchmark"
          value="₹ 2,240 / Qtl"
          subtext="APMC Modal Price Trajectory"
          icon={LineChart}
          badgeText="ARIMA"
        />
      </div>

      {/* Quick Action Modules Cards in Home Theme */}
      <div className="space-y-4">
        <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neon-400">
          Advisory & Monitoring Modules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Link
            to="/dashboard/crop-selection"
            className="group p-6 rounded-3xl bg-agri-900 border border-white/10 hover:border-neon-500/50 transition-all shadow-xl hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-neon-400 mb-4 group-hover:bg-neon-500 group-hover:text-agri-950 transition-colors">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-neon-400 transition-colors mb-2">
                Crop Selection
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                Input soil N-P-K, pH, and climate parameters to discover top suited crop recommendations.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-neon-400 pt-2 border-t border-white/10">
              <span>Open Module</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          <Link
            to="/dashboard/disease-detection"
            className="group p-6 rounded-3xl bg-agri-900 border border-white/10 hover:border-neon-500/50 transition-all shadow-xl hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-neon-400 mb-4 group-hover:bg-neon-500 group-hover:text-agri-950 transition-colors">
                <ScanLine className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-neon-400 transition-colors mb-2">
                Leaf Disease Detection
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                Upload leaf photographs for instant diagnostic classification using EfficientNet vision models.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-neon-400 pt-2 border-t border-white/10">
              <span>Open Module</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          <Link
            to="/dashboard/preventive-alerts"
            className="group p-6 rounded-3xl bg-agri-900 border border-white/10 hover:border-neon-500/50 transition-all shadow-xl hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-neon-400 mb-4 group-hover:bg-neon-500 group-hover:text-agri-950 transition-colors">
                <BellRing className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-neon-400 transition-colors mb-2">
                Preventive Risk Alerts
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                Track rolling humidity and wetness hours to foresee disease outbreaks prior to visible symptoms.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-neon-400 pt-2 border-t border-white/10">
              <span>Open Module</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          <Link
            to="/dashboard/disease-advisory"
            className="group p-6 rounded-3xl bg-agri-900 border border-white/10 hover:border-neon-500/50 transition-all shadow-xl hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-neon-400 mb-4 group-hover:bg-neon-500 group-hover:text-agri-950 transition-colors">
                <BotMessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-neon-400 transition-colors mb-2">
                Agentic RAG Advisory
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                Autonomous AI agents synthesizing verified agronomic treatments translated into local dialects.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-neon-400 pt-2 border-t border-white/10">
              <span>Open Module</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          <Link
            to="/dashboard/market-prediction"
            className="group p-6 rounded-3xl bg-agri-900 border border-white/10 hover:border-neon-500/50 transition-all shadow-xl hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-neon-400 mb-4 group-hover:bg-neon-500 group-hover:text-agri-950 transition-colors">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-neon-400 transition-colors mb-2">
                Market Price Forecasting
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                Time-series ARIMA predictions indicating optimal harvest dispatch times and mandi rates.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-neon-400 pt-2 border-t border-white/10">
              <span>Open Module</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          <Link
            to="/dashboard/farm-profile"
            className="group p-6 rounded-3xl bg-agri-900 border border-white/10 hover:border-neon-500/50 transition-all shadow-xl hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-neon-400 mb-4 group-hover:bg-neon-500 group-hover:text-agri-950 transition-colors">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-neon-400 transition-colors mb-2">
                Farm Plot Profile
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                Maintain soil testing parameters, plot dimensions, and historical crop rotation logs.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-neon-400 pt-2 border-t border-white/10">
              <span>Open Module</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </div>

      {/* Visualizations: Weekly Agro-Climatic Area Chart in Home Theme */}
      <div className="bg-agri-900 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
          <div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Weekly Agro-Climatic Profile
            </h3>
            <p className="text-xs text-white/50">
              Rolling temperature and relative humidity trends tracked for preventive pathogen models
            </p>
          </div>
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neon-400">
            Rolling 7 Days
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sampleWeatherData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="humGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4f938" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#d4f938" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis dataKey="day" stroke="#ffffff60" fontSize={12} tickLine={false} />
              <YAxis stroke="#ffffff60" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#071d12',
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  fontSize: '12px',
                  color: '#ffffff',
                }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke="#f59e0b"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#tempGradient)"
                name="Temperature (°C)"
              />
              <Area
                type="monotone"
                dataKey="humidity"
                stroke="#d4f938"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#humGradient)"
                name="Humidity (%)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
