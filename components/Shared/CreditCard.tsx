
import React from 'react';
import { CardData } from '../../types';
import { Wifi } from 'lucide-react';

interface CreditCardProps {
  card: CardData;
  className?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

const CreditCard: React.FC<CreditCardProps> = ({ card, className = '', isSelected = false, onClick }) => {
  const getVariantStyles = () => {
    switch (card.variant) {
      case 'neon':
        return 'bg-[#ccff00] text-black';
      case 'dark':
        return 'bg-gray-900 text-white';
      case 'white':
        return 'bg-white text-black border border-gray-200';
      default:
        return 'bg-gray-100 text-black';
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`relative flex-shrink-0 w-72 h-44 rounded-2xl p-6 flex flex-col justify-between shadow-lg transition-transform duration-300 ${getVariantStyles()} ${className} ${isSelected ? 'ring-4 ring-blue-500/30 scale-105' : 'hover:scale-[1.02] active:scale-[0.98]'} cursor-pointer`}
    >
      {/* Top Row */}
      <div className="flex justify-between items-start">
        <div className="text-lg font-bold tracking-wider">NeoBank</div>
        <Wifi className="w-6 h-6 opacity-70 rotate-90" />
      </div>

      {/* Middle Chip (Visual Only) */}
      <div className="flex items-center gap-2">
         <div className={`w-10 h-7 rounded-md ${card.variant === 'dark' ? 'bg-yellow-600' : 'bg-yellow-500/80'}`}></div>
         <Wifi className="w-4 h-4 opacity-50 rotate-90" />
      </div>

      {/* Bottom Row */}
      <div className="flex justify-between items-end">
        <div className="flex flex-col">
            <span className={`text-xs font-medium mb-1 opacity-70`}>Card Number</span>
            <div className="text-xl font-mono tracking-widest">•••• {card.last4}</div>
        </div>
        <div className="font-bold italic text-lg">
            {card.type === 'visa' ? 'VISA' : 'Mastercard'}
        </div>
      </div>
    </div>
  );
};

export default CreditCard;
