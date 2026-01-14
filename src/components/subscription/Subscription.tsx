import React from 'react';
import { useApp } from '../../context/AppContext';
import { Crown, Check } from 'lucide-react';
import { formatCurrency, formatDate } from '../../lib/utils';

const Subscription: React.FC = () => {
  const { subscription, plan } = useApp();

  const features = plan?.features || [];

  return (
    <div className="min-h-screen pb-24 p-6 safe-area-top">
      <h1 className="text-2xl font-bold mb-6">Subscription</h1>

      {/* Current Plan */}
      <div className="glass-card rounded-2xl p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-500" />
              {plan?.name}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 capitalize mt-1">
              Status: {subscription?.status}
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{formatCurrency(plan?.price || 0)}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              per {plan?.interval}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Start Date</p>
            <p className="font-semibold">
              {subscription?.start_date ? formatDate(subscription.start_date, 'short') : 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Valid Until</p>
            <p className="font-semibold">
              {subscription?.end_date ? formatDate(subscription.end_date, 'short') : 'N/A'}
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Features</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-emerald-500" />
              <span>{plan?.max_wallets} Wallets</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-emerald-500" />
              <span>{plan?.max_spaces} Spaces</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-emerald-500" />
              <span>{plan?.max_goals} Goals</span>
            </div>
            {plan?.cloud_sync_enabled && (
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-emerald-500" />
                <span>Cloud Sync</span>
              </div>
            )}
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="capitalize">{feature.replace(/_/g, ' ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upgrade Notice */}
      <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
        <h3 className="font-semibold mb-2">Need More?</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          Contact support to upgrade your plan or extend your subscription
        </p>
        <button className="btn-primary w-full">Contact Support</button>
      </div>
    </div>
  );
};

export default Subscription;
