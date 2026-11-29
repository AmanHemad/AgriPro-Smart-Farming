import React from 'react';

const StatCard = ({
  title,
  value,
  subtext,
  icon: Icon,
  badgeText,
}) => {
  return (
    <div className="bg-agri-900 rounded-3xl border border-white/10 p-6 shadow-xl hover:border-neon-500/40 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-neon-400">
          {title}
        </span>
        {Icon && (
          <div className="w-10 h-10 rounded-2xl bg-black/40 border border-white/10 text-neon-400 flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      <div className="flex items-baseline gap-2 mb-1.5">
        <span className="text-2xl sm:text-3xl font-black text-white">{value}</span>
        {badgeText && (
          <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-neon-400">
            {badgeText}
          </span>
        )}
      </div>
      {subtext && <p className="text-xs text-white/60">{subtext}</p>}
    </div>
  );
};

export default StatCard;
