
import React, { useState } from 'react';
import { Bell, Eye, EyeOff, Plus, Coffee, Smartphone, Car, DollarSign, ShoppingBag } from 'lucide-react';
import CreditCard from './Shared/CreditCard';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { AppScreen } from '../types';
import { useApp } from '../context/AppContext';

interface DashboardProps {
  onNavigate: (screen: AppScreen) => void;
}

const chartData = [
  { value: 2000 },
  { value: 3000 },
  { value: 2500 },
  { value: 4000 },
  { value: 3200 },
  { value: 3500 },
  { value: 3200 },
];

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { user, balance, cards, transactions, showToast } = useApp();
  const [showBalance, setShowBalance] = useState(true);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Math.abs(amount));
  };

  const handleBellClick = () => {
    showToast('You have no new notifications', 'info');
  };

  const handleCardClick = (last4: string) => {
    navigator.clipboard.writeText(`4400 1234 5678 ${last4}`);
    showToast(`Card ending in ${last4} copied to clipboard`, 'success');
  };

  const handleTransactionClick = (merchant: string, amount: number) => {
    showToast(`${merchant}: ${formatCurrency(amount)}`, 'info');
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Food & Drink': return <Coffee className="w-5 h-5 text-orange-500" />;
      case 'Electronics': return <Smartphone className="w-5 h-5 text-blue-500" />;
      case 'Transport': return <Car className="w-5 h-5 text-gray-800 dark:text-gray-200" />;
      case 'Income': return <DollarSign className="w-5 h-5 text-green-600" />;
      default: return <ShoppingBag className="w-5 h-5 text-purple-500" />;
    }
  };

  return (
    <div className="flex flex-col h-full pb-24 animate-fade-in bg-gray-50 dark:bg-black transition-colors duration-300">
      {/* Header */}
      <header className="flex justify-between items-center p-6 pt-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Good morning,</h1>
          <h2 className="text-2xl font-light text-gray-600 dark:text-gray-400">{user.name}</h2>
        </div>
        <button 
            onClick={handleBellClick}
            className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors active:scale-95"
        >
          <Bell className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        </button>
      </header>

      {/* Balance Card */}
      <section className="px-6 mb-8">
        <div className="relative bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-md overflow-hidden transition-all hover:shadow-lg border border-transparent dark:border-gray-800 group">
           {/* Chart Background */}
           <div className="absolute bottom-0 left-0 right-0 h-24 opacity-10 pointer-events-none">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                <Area type="monotone" dataKey="value" stroke="#ccff00" fill="#ccff00" strokeWidth={3} />
                </AreaChart>
            </ResponsiveContainer>
           </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Total Balance</span>
              <button 
                onClick={() => setShowBalance(!showBalance)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors active:scale-95"
              >
                {showBalance ? <Eye className="w-5 h-5 text-gray-400" /> : <EyeOff className="w-5 h-5 text-gray-400" />}
              </button>
            </div>
            <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight min-h-[40px]">
              {showBalance ? formatCurrency(balance) : '••••••'}
            </div>
            <button 
                onClick={() => onNavigate(AppScreen.ADD_MONEY)}
                className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors active:scale-95 transform shadow-lg"
            >
              Add money
            </button>
          </div>
        </div>
      </section>

      {/* Your Cards */}
      <section className="mb-8">
        <div className="flex items-center justify-between px-6 mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Your Cards</h3>
            <button 
                onClick={() => onNavigate(AppScreen.ADD_CARD)}
                className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1 hover:text-gray-900 dark:hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
                <Plus className="w-4 h-4" /> New card
            </button>
        </div>
        {/* Added snap-mandatory, scroll-smooth, touch-pan-x and pb-8 for better scrolling experience */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth px-6 gap-4 pb-8 no-scrollbar touch-pan-x">
          {cards.map((card) => (
            // Added shrink-0 to prevent cards from squishing
            <div key={card.id} className="snap-center shrink-0">
                <CreditCard card={card} onClick={() => handleCardClick(card.last4)} />
            </div>
          ))}
          {cards.length === 0 && (
             <div 
                onClick={() => onNavigate(AppScreen.ADD_CARD)}
                className="w-72 h-44 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center text-gray-400 dark:text-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:text-gray-500 dark:hover:text-gray-500 cursor-pointer transition-colors active:scale-95 shrink-0"
             >
                <Plus className="w-8 h-8 mb-2" />
                <span className="font-medium">Add your first card</span>
             </div>
          )}
        </div>
      </section>

      {/* Transactions */}
      <section className="px-6 flex-1">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Transactions</h3>
        <div className="flex flex-col gap-4">
          {transactions.map((t) => (
            <div 
                key={t.id} 
                onClick={() => handleTransactionClick(t.merchant, t.amount)}
                className="flex items-center justify-between bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm animate-slide-in border border-transparent dark:border-gray-800 active:scale-[0.98] transition-transform cursor-pointer hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-xl transition-colors">
                    {getCategoryIcon(t.category)}
                </div>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">{t.merchant}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{t.date}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`font-bold ${t.amount > 0 ? 'text-green-600' : 'text-gray-900 dark:text-white'}`}>
                  {t.amount > 0 ? '+' : ''}{formatCurrency(t.amount)}
                </div>
                {t.cashback && (
                  <div className="text-xs text-green-600 font-medium">
                    +{formatCurrency(t.cashback)}
                  </div>
                )}
              </div>
            </div>
          ))}
          {transactions.length === 0 && (
            <div className="text-center py-8 text-gray-400 dark:text-gray-600">
                No recent transactions
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
