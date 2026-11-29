import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Sprout,
  Compass,
  ScanLine,
  BellRing,
  BotMessageSquare,
  Activity,
  TrendingUp,
  LineChart,
  History,
  Settings,
  X,
  ExternalLink,
} from 'lucide-react';

const navItems = [
  {
    category: 'Core Dashboard',
    items: [
      { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
      { name: 'My Farm Profile', path: '/dashboard/farm-profile', icon: Compass },
    ],
  },
  {
    category: 'Advisory & AI Services',
    items: [
      { name: 'Crop Selection', path: '/dashboard/crop-selection', icon: Sprout, badge: 'XGBoost' },
      { name: 'Disease Detection', path: '/dashboard/disease-detection', icon: ScanLine, badge: 'CNN' },
      { name: 'Preventive Alerts', path: '/dashboard/preventive-alerts', icon: BellRing, badge: 'LSTM' },
      { name: 'Disease Advisory', path: '/dashboard/disease-advisory', icon: BotMessageSquare, badge: 'RAG' },
    ],
  },
  {
    category: 'Monitoring & Markets',
    items: [
      { name: 'Growth Monitoring', path: '/dashboard/growth-monitoring', icon: Activity },
      { name: 'Yield Prediction', path: '/dashboard/yield-prediction', icon: TrendingUp },
      { name: 'Market & Sales', path: '/dashboard/market-prediction', icon: LineChart, badge: 'ARIMA' },
    ],
  },
  {
    category: 'Account & Logs',
    items: [
      { name: 'Prediction History', path: '/dashboard/prediction-history', icon: History },
      { name: 'Farm Settings', path: '/dashboard/settings', icon: Settings },
    ],
  },
];

const DashboardSidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar container in dark theme */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-agri-900 border-r border-white/10 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-16 px-6 border-b border-white/10 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 group">
            <span className="text-xl font-black tracking-wider text-white uppercase">
              AGRI<span className="text-neon-500">PRO</span>
            </span>
          </NavLink>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {navItems.map((group, idx) => (
            <div key={idx}>
              <h3 className="px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-neon-400 mb-2">
                {group.category}
              </h3>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === '/dashboard'}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                            isActive
                              ? 'bg-neon-500 text-agri-950 font-bold shadow-md'
                              : 'text-white/70 hover:bg-white/10 hover:text-white'
                          }`
                        }
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-neon-400">
                            {item.badge}
                          </span>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Sidebar Footer info */}
        <div className="p-4 border-t border-white/10 bg-agri-950">
          <div className="flex items-center justify-between text-xs text-white/60 mb-2">
            <span>AgriPro Platform</span>
            <span className="inline-block w-2 h-2 rounded-full bg-neon-500 animate-pulse" />
          </div>
          <NavLink
            to="/"
            className="flex items-center gap-1.5 text-xs font-semibold text-neon-400 hover:text-neon-300"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Back to Public Portal
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
