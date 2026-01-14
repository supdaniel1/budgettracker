import React from 'react';
import { Wallet } from 'lucide-react';
import EmptyState from '../common/EmptyState';

const Wallets: React.FC = () => {
  return (
    <div className="min-h-screen pb-24 p-6 safe-area-top">
      <h1 className="text-2xl font-bold mb-6">Wallets</h1>
      <EmptyState
        icon={Wallet}
        title="No Wallets Yet"
        description="Create your first wallet to start tracking your finances"
        action={{ label: 'Create Wallet', onClick: () => console.log('Create wallet') }}
      />
    </div>
  );
};

export default Wallets;
