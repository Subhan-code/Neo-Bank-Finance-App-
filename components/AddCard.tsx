
import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CreditCard from './Shared/CreditCard';
import { CardData } from '../types';

interface AddCardProps {
  onBack: () => void;
}

const AddCard: React.FC<AddCardProps> = ({ onBack }) => {
  const { addCard, user } = useApp();
  const [cardType, setCardType] = useState<'visa' | 'mastercard'>('visa');
  const [variant, setVariant] = useState<'neon' | 'dark' | 'white'>('neon');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Preview card object
  const previewCard: CardData = {
    id: 'preview',
    last4: 'xxxx',
    balance: 0,
    type: cardType,
    variant: variant,
    expiry: '12/28' // Default future expiry
  };

  const handleCreateCard = () => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      addCard({
        type: cardType,
        variant: variant,
        expiry: '12/28'
      });
      onBack();
    }, 800);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-black animate-fade-in pb-8 transition-colors duration-300">
      {/* Header */}
      <header className="flex items-center p-6 pt-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-900 dark:text-white" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white ml-4">New Card</h1>
      </header>

      <div className="flex-1 overflow-y-auto px-6">
        
        {/* Card Preview */}
        <div className="flex justify-center mb-8 py-4">
             <CreditCard card={previewCard} className="shadow-xl transform hover:scale-105 transition-transform duration-300" />
        </div>

        <div className="space-y-6">
            {/* Card Type Selection */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border border-transparent dark:border-gray-800">
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-4">Card Network</label>
                <div className="grid grid-cols-2 gap-4">
                    <button 
                        onClick={() => setCardType('visa')}
                        className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${cardType === 'visa' ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'}`}
                    >
                        Visa
                    </button>
                    <button 
                        onClick={() => setCardType('mastercard')}
                        className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${cardType === 'mastercard' ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'}`}
                    >
                        Mastercard
                    </button>
                </div>
            </div>

            {/* Style Selection */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border border-transparent dark:border-gray-800">
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-4">Card Style</label>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x scroll-smooth touch-pan-x">
                    <StyleOption 
                        color="bg-[#ccff00]" 
                        label="Neon" 
                        selected={variant === 'neon'} 
                        onClick={() => setVariant('neon')} 
                    />
                    <StyleOption 
                        color="bg-gray-900" 
                        label="Dark" 
                        selected={variant === 'dark'} 
                        onClick={() => setVariant('dark')} 
                    />
                    <StyleOption 
                        color="bg-white border border-gray-200" 
                        label="Minimal" 
                        selected={variant === 'white'} 
                        onClick={() => setVariant('white')} 
                    />
                </div>
            </div>

            {/* Info Note */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl text-blue-700 dark:text-blue-300 text-sm leading-relaxed">
                <p>Your new card will be instantly available for digital use. Physical card delivery takes 3-5 business days.</p>
            </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="p-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <button 
            onClick={handleCreateCard}
            disabled={isSubmitting}
            className={`w-full py-4 rounded-xl font-bold text-white dark:text-black flex items-center justify-center gap-2 transition-all ${isSubmitting ? 'bg-gray-700' : 'bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 active:scale-95'}`}
        >
            {isSubmitting ? 'Creating...' : 'Create Virtual Card'}
        </button>
      </div>
    </div>
  );
};

const StyleOption = ({ color, label, selected, onClick }: { color: string, label: string, selected: boolean, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className={`flex flex-col items-center gap-2 min-w-[80px] shrink-0 snap-center`}
    >
        <div className={`w-16 h-10 rounded-lg ${color} shadow-sm ${selected ? 'ring-2 ring-offset-2 ring-black dark:ring-white dark:ring-offset-black' : ''} transition-all`}></div>
        <span className={`text-xs font-medium ${selected ? 'text-black dark:text-white' : 'text-gray-400'}`}>{label}</span>
    </button>
);

export default AddCard;
