import React from 'react';

const statusStyles = {
  Active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Inactive: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
};

const typeStyles = {
  Basic: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  Premium: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  VIP: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
};

export function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
      {status}
    </span>
  );
}

export function TypeBadge({ type }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${typeStyles[type]}`}>
      {type}
    </span>
  );
}
