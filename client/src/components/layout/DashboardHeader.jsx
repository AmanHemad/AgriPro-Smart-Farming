import React, { useState, useEffect } from 'react';
import { Menu, CloudSun, CheckCircle2, AlertCircle, LogOut } from 'lucide-react';
import { checkBackendHealth } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const DashboardHeader = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const [backendStatus, setBackendStatus] = useState({
    checked: false,
    healthy: false,
    dbConnected: false,
  });

  useEffect(() => {
    let mounted = true;
    checkBackendHealth()
      .then((res) => {
        if (mounted && res?.data) {
          setBackendStatus({
            checked: true,
            healthy: res.data.status === 'healthy',
            dbConnected: res.data.database?.connected || false,
          });
        }
      })
      .catch(() => {
        if (mounted) {
          setBackendStatus({
            checked: true,
            healthy: false,
            dbConnected: false,
          });
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 bg-agri-900/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 flex items-center justify-between">
      {/* Mobile toggle & title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg text-white/70 hover:bg-white/10 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden sm:block">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-bold text-white tracking-wide">AgriPro Farmer Dashboard</h1>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-neon-500/10 text-neon-400 border border-neon-500/30">
              v1.2.0
            </span>
          </div>
          <p className="text-[11px] text-white/50">Integrated Agricultural Advisory Workspace</p>
        </div>
      </div>

      {/* Status chips & User profile */}
      <div className="flex items-center gap-3">
        {/* Backend & DB Health Indicator */}
        <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-white/10 text-xs">
          {backendStatus.healthy ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-neon-400" />
              <span className="text-white/80 font-medium">Backend: Live</span>
              <span className="text-white/20">|</span>
              <span className={backendStatus.dbConnected ? 'text-neon-400 font-medium' : 'text-amber-400'}>
                MongoDB: {backendStatus.dbConnected ? 'Atlas Live' : 'Connecting'}
              </span>
            </>
          ) : (
            <>
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-white/70">Backend Connecting...</span>
            </>
          )}
        </div>

        {/* Quick Weather pill */}
        <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white text-xs font-medium">
          <CloudSun className="w-3.5 h-3.5 text-amber-400" />
          <span>28°C Sunny • 62% RH</span>
        </div>

        {/* Farmer Profile Avatar */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-white/10">
          <div className="w-8 h-8 rounded-full bg-neon-500 text-agri-950 font-black text-xs flex items-center justify-center shadow-md">
            {user?.name ? user.name.slice(0, 2).toUpperCase() : 'FT'}
          </div>
          <div className="hidden lg:block text-left">
            <span className="block text-xs font-bold text-white leading-tight">
              {user?.name || 'Farmer Demo'}
            </span>
            <span className="block text-[10px] text-neon-400 font-mono">
              {user?.location?.district ? `${user.location.district}, ${user.location.state}` : 'Active Plot'}
            </span>
          </div>

          {user && (
            <button
              onClick={logout}
              title="Sign Out"
              className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors ml-1"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
