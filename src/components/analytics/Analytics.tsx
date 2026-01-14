import React from 'react';
import { BarChart3 } from 'lucide-react';
import EmptyState from '../common/EmptyState';

const Analytics: React.FC = () => {
  return (
    <div className="min-h-screen pb-24 p-6 safe-area-top">
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>
      <EmptyState
        icon={BarChart3}
        title="No Analytics Data"
        description="Start adding transactions to see your financial insights"
      />
    </div>
  );
};

export default Analytics;
