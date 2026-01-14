import React, { useState } from 'react';
import { Search, Book, Mail } from 'lucide-react';

const HelpCenter: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const articles = [
    { id: 1, title: 'Getting Started', category: 'Basics', icon: Book },
    { id: 2, title: 'Managing Wallets', category: 'Wallets', icon: Book },
    { id: 3, title: 'Recording Transactions', category: 'Transactions', icon: Book },
    { id: 4, title: 'Setting Up Bills', category: 'Bills', icon: Book },
    { id: 5, title: 'Creating Goals', category: 'Goals', icon: Book },
    { id: 6, title: 'Understanding Analytics', category: 'Analytics', icon: Book },
  ];

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-24 p-6 safe-area-top">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Help Center</h1>

        {/* Search */}
        <div className="glass-card rounded-2xl p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>

        {/* Articles */}
        <div className="space-y-2 mb-6">
          {filteredArticles.map((article) => {
            const Icon = article.icon;
            return (
              <button
                key={article.id}
                className="w-full glass-card rounded-xl p-4 text-left hover:shadow-glass-lg transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{article.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{article.category}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Contact Support */}
        <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Need More Help?</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Contact our support team
              </p>
            </div>
          </div>
          <button className="btn-primary w-full">Contact Support</button>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
