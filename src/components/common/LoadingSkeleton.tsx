import React from 'react';

export const CardSkeleton: React.FC = () => (
  <div className="glass-card rounded-2xl p-6 animate-pulse">
    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-4" />
    <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-2/3 mb-2" />
    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
  </div>
);

export const TransactionSkeleton: React.FC = () => (
  <div className="flex items-center gap-4 p-4 animate-pulse">
    <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-700" />
    <div className="flex-1">
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-2" />
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/4" />
    </div>
    <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-20" />
  </div>
);

export const DashboardSkeleton: React.FC = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-2 gap-4">
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
    </div>
    <div className="space-y-2">
      <TransactionSkeleton />
      <TransactionSkeleton />
      <TransactionSkeleton />
    </div>
  </div>
);

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="space-y-2">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="h-16 glass-card rounded-xl animate-pulse" />
    ))}
  </div>
);
