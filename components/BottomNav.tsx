import React from 'react';
import { Home, Map, ArrowRightLeft, Settings, User } from 'lucide-react';
import { AppScreen } from '../types';

interface BottomNavProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const isHidden = currentScreen === AppScreen.ADD_MONEY;

  if (isHidden) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 px-6 py-4 z-50 max-w-md mx-auto transition-colors duration-300">
      <div className="flex justify-between items-center">
        <NavButton 
            icon={<Home className="w-6 h-6" />} 
            isActive={currentScreen === AppScreen.DASHBOARD} 
            onClick={() => onNavigate(AppScreen.DASHBOARD)} 
        />
        <NavButton 
            icon={<Map className="w-6 h-6" />} 
            isActive={currentScreen === AppScreen.MAP} 
            onClick={() => onNavigate(AppScreen.MAP)} 
        />
        <NavButton 
            icon={<ArrowRightLeft className="w-6 h-6" />} 
            isActive={currentScreen === AppScreen.TRANSFER} 
            onClick={() => onNavigate(AppScreen.TRANSFER)} 
        />
        <NavButton 
            icon={<Settings className="w-6 h-6" />} 
            isActive={currentScreen === AppScreen.SETTINGS} 
            onClick={() => onNavigate(AppScreen.SETTINGS)} 
        />
        <NavButton 
            icon={<User className="w-6 h-6" />} 
            isActive={currentScreen === AppScreen.PROFILE} 
            onClick={() => onNavigate(AppScreen.PROFILE)} 
        />
      </div>
    </div>
  );
};

const NavButton = ({ icon, isActive, onClick }: { icon: React.ReactNode, isActive: boolean, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className={`p-2 rounded-xl transition-all duration-200 ${isActive ? 'text-black bg-gray-100 dark:text-white dark:bg-gray-800 scale-110 shadow-sm' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
    >
        {icon}
    </button>
);

export default BottomNav;