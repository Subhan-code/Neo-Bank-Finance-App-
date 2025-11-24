
import React, { useState } from 'react';
import { ArrowLeft, Landmark, Smartphone, CreditCard as CreditCardIcon, Wallet, CheckCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CreditCard from './Shared/CreditCard';

interface AddMoneyProps {
  onBack: () => void;
}

const AddMoney: React.FC<AddMoneyProps> = ({ onBack }) => {
  const { cards, addMoney } = useApp();
  const [selectedCardId, setSelectedCardId] = useState(cards.length > 0 ? cards[0].id : '');
  const [isInputModalOpen, setIsInputModalOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleMethodClick = (methodName: string) => {
    setSelectedMethod(methodName);
    setIsInputModalOpen(true);
    setAmount('');
    setIsSuccess(false);
  };

  const handleAddMoney = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) return;

    setIsProcessing(true);
    
    // Simulate network delay
    setTimeout(() => {
        addMoney(numAmount, `Top up via ${selectedMethod}`);
        setIsProcessing(false);
        setIsSuccess(true);
        
        // Close modal after success
        setTimeout(() => {
            setIsInputModalOpen(false);
            onBack();
        }, 1500);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-black animate-fade-in pb-8 relative transition-colors duration-300">
      {/* Header */}
      <header className="flex items-center p-6 pt-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-900 dark:text-white" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white ml-4">Add Money</h1>
      </header>

      {/* Card Carousel Selector */}
      <section className="mb-8">
        <div className="px-6 mb-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Choose card to top up</p>
        </div>
        {/* Added snap-mandatory, scroll-smooth, touch-pan-x and increased pb to 8 */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth px-6 gap-4 pb-8 no-scrollbar touch-pan-x">
          {cards.map((card) => (
            // Added shrink-0
            <div 
                key={card.id} 
                className="snap-center cursor-pointer shrink-0"
                onClick={() => setSelectedCardId(card.id)}
            >
                <CreditCard 
                    card={card} 
                    isSelected={selectedCardId === card.id}
                />
            </div>
          ))}
           {cards.length === 0 && (
             <div className="w-72 h-44 flex items-center justify-center bg-gray-200 dark:bg-gray-800 rounded-2xl text-gray-500 dark:text-gray-400 shrink-0">
                No cards available
             </div>
          )}
        </div>
      </section>

      {/* Options List */}
      <section className="px-6 flex-1">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Add Money to Neobank</h3>
        
        <div className="flex flex-col gap-3">
            <OptionItem 
                icon={<Landmark className="w-6 h-6 text-blue-600" />}
                title="Move your direct deposit"
                subtitle="Get paid up to 2 days early"
                onClick={() => handleMethodClick('Direct Deposit')}
            />
            <OptionItem 
                icon={<Wallet className="w-6 h-6 text-purple-600" />}
                title="Transfer from other banks"
                subtitle="Usually takes 1-3 business days"
                onClick={() => handleMethodClick('Bank Transfer')}
            />
            <OptionItem 
                icon={<Smartphone className="w-6 h-6 text-black dark:text-white" />}
                title="Apple Pay"
                subtitle="Instant transfer"
                onClick={() => handleMethodClick('Apple Pay')}
            />
             <OptionItem 
                icon={<CreditCardIcon className="w-6 h-6 text-green-600" />}
                title="Debit / Credit Card"
                subtitle="Instant transfer with small fee"
                onClick={() => handleMethodClick('Debit Card')}
            />
        </div>
      </section>

      {/* Amount Input Modal */}
      {isInputModalOpen && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center animate-fade-in">
            <div className="bg-white dark:bg-gray-900 w-full sm:w-96 sm:rounded-3xl rounded-t-3xl p-6 animate-slide-up shadow-2xl border-t border-gray-100 dark:border-gray-800">
                {isSuccess ? (
                    <div className="flex flex-col items-center py-10">
                        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 animate-bounce">
                            <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-500" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Success!</h3>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">Money has been added to your account.</p>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold dark:text-white">Add Amount</h3>
                            <button onClick={() => setIsInputModalOpen(false)} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                                <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                            </button>
                        </div>
                        <div className="mb-8">
                            <label className="text-sm text-gray-500 dark:text-gray-400 mb-2 block">Enter amount</label>
                            <div className="relative">
                                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl font-bold text-gray-400">$</span>
                                <input 
                                    type="number" 
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0.00"
                                    autoFocus
                                    className="w-full text-4xl font-bold text-gray-900 dark:text-white border-b-2 border-gray-200 dark:border-gray-700 focus:border-black dark:focus:border-white outline-none py-2 pl-8 bg-transparent"
                                />
                            </div>
                        </div>
                        <button 
                            onClick={handleAddMoney}
                            disabled={!amount || isProcessing}
                            className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all ${!amount || isProcessing ? 'bg-gray-300 dark:bg-gray-700' : 'bg-black dark:bg-white dark:text-black active:scale-95'}`}
                        >
                            {isProcessing ? 'Processing...' : 'Confirm Transaction'}
                        </button>
                    </>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

const OptionItem = ({ icon, title, subtitle, onClick }: { icon: React.ReactNode, title: string, subtitle: string, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className="flex items-center justify-between bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow w-full text-left group active:scale-[0.99] duration-150 border border-transparent dark:border-gray-800"
    >
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center group-hover:bg-gray-100 dark:group-hover:bg-gray-700 transition-colors">
                {icon}
            </div>
            <div>
                <div className="font-bold text-gray-900 dark:text-white">{title}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</div>
            </div>
        </div>
    </button>
);

export default AddMoney;
