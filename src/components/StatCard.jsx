import React from 'react';

export default function StatCard({ icon: Icon, label, value, sub, color }) {
  const colorMap = {
    accent: 'bg-accent/10 text-accent',
    emerald: 'bg-emerald/10 text-emerald-500',
    amber: 'bg-amber/10 text-amber-500',
  };

  return (
    <div className="bg-white dark:bg-card border border-light-border dark:border-border rounded-2xl p-6 flex items-start gap-4 hover:shadow-lg transition-shadow duration-200">
      <div className={`p-3 rounded-xl ${colorMap[color] || colorMap.accent}`}>
        <Icon size={22} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-muted font-medium uppercase tracking-wide">{label}</p>
        <p className="text-3xl font-bold mt-1 text-ink dark:text-white">{value}</p>
        {sub && <p className="text-xs text-muted mt-1">{sub}</p>}
      </div>
    </div>
  );
}
