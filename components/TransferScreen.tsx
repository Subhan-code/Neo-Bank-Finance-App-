
import React, { useState } from 'react';
import { Search, User, Send, Clock, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TransferScreen: React.FC = () => {
  const { showToast, user, balance } = useApp();
  const [selectedContact, setSelectedContact] = useState<string | null>(null);

  const contacts = [
    { id: 1, name: 'Alice Smith', avatar: 'A' },
    { id: 2, name: 'Bob Jones', avatar: 'B' },
    { id: 3, name: 'Charlie Day', avatar: 'C' },
    { id: 4, name: 'Diana Prince', avatar: 'D' },
  ];

  const handleSend = () => {
    if (selectedContact) {
        showToast(`Transfer request sent to contact`, 'success');
        setSelectedContact(null);
    } else {
        showToast('Please select a contact first', 'error');
    }
  };

  return (
    <div className="flex flex-col h-full pb-24 animate-fade-in bg-gray-50 dark:bg-black transition-colors duration-300">
      <div className="p-6 pt-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Transfer Money</h1>
        
        <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm mb-6 flex items-center justify-between">
            <div>
                <p className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase">Available Balance</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">${balance.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full">
                <Send className="w-6 h-6 text-black dark:text-white" />
            </div>
        </div>

        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Contacts</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            <div className="flex flex-col items-center gap-2 min-w-[60px]">
                <div className="w-14 h-14 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 cursor-pointer hover:border-gray-500 hover:text-gray-600 transition-colors">
                    <Search className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium text-gray-500">Search</span>
            </div>
            {contacts.map(c => (
                <div 
                    key={c.id} 
                    onClick={() => setSelectedContact(c.name)}
                    className="flex flex-col items-center gap-2 min-w-[60px] cursor-pointer group"
                >
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold transition-all ${selectedContact === c.name ? 'bg-black text-white ring-2 ring-offset-2 ring-black dark:bg-white dark:text-black' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300 group-hover:scale-105'}`}>
                        {c.avatar}
                    </div>
                    <span className={`text-xs font-medium ${selectedContact === c.name ? 'text-black dark:text-white' : 'text-gray-500'}`}>{c.name.split(' ')[0]}</span>
                </div>
            ))}
        </div>

        <h3 className="font-bold text-gray-900 dark:text-white mb-4 mt-4">Recent Activity</h3>
        <div className="space-y-3">
             {[1, 2].map(i => (
                <div key={i} className="bg-white dark:bg-gray-900 p-4 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center text-orange-600">
                            <Clock className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 dark:text-white text-sm">Pending Request</p>
                            <p className="text-xs text-gray-500">To: Mike Ross</p>
                        </div>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">-$50.00</span>
                </div>
             ))}
        </div>
      </div>

      {selectedContact && (
        <div className="absolute bottom-24 left-6 right-6 animate-slide-up">
             <button 
                onClick={handleSend}
                className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
             >
                Send to {selectedContact} <ArrowRight className="w-5 h-5" />
             </button>
        </div>
      )}
    </div>
  );
};

export default TransferScreen;
