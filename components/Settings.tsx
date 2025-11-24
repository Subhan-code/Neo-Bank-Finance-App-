
import React from 'react';
import { ArrowLeft, Moon, Sun, Bell, Lock, HelpCircle, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SettingsProps {
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ onBack }) => {
  const { isDarkMode, toggleTheme, showToast } = useApp();

  const handleLinkClick = (title: string) => {
    showToast(`${title} page coming soon!`, 'info');
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-black animate-fade-in">
      {/* Header */}
      <header className="flex items-center p-6 pt-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors active:scale-95">
          <ArrowLeft className="w-6 h-6 text-gray-900 dark:text-white" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white ml-4">Settings</h1>
      </header>

      <div className="px-6 py-2 flex-1">
        
        <SectionTitle title="Appearance" />
        <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-900 dark:text-white">
                        {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </div>
                    <div className="font-medium text-gray-900 dark:text-white">Dark Mode</div>
                </div>
                <button 
                    onClick={toggleTheme}
                    className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 ease-in-out active:scale-95 ${isDarkMode ? 'bg-green-500' : 'bg-gray-300'}`}
                >
                    <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isDarkMode ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </button>
            </div>
        </div>

        <SectionTitle title="General" />
        <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm mb-6">
            <SettingsLink 
                icon={<Bell className="w-5 h-5" />} 
                title="Notifications" 
                onClick={() => handleLinkClick('Notifications')} 
            />
            <div className="h-px bg-gray-100 dark:bg-gray-800 mx-4"></div>
            <SettingsLink 
                icon={<Lock className="w-5 h-5" />} 
                title="Privacy & Security" 
                onClick={() => handleLinkClick('Privacy & Security')} 
            />
        </div>

        <SectionTitle title="Support" />
        <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm mb-6">
             <SettingsLink 
                icon={<HelpCircle className="w-5 h-5" />} 
                title="Help Center" 
                onClick={() => handleLinkClick('Help Center')} 
            />
        </div>

        <div className="text-center text-xs text-gray-400 mt-8">
            Version 1.0.2 (Build 230)
        </div>

      </div>
    </div>
  );
};

const SectionTitle = ({ title }: { title: string }) => (
    <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-2">{title}</h3>
);

const SettingsLink = ({ icon, title, onClick }: { icon: React.ReactNode, title: string, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group active:bg-gray-100 dark:active:bg-gray-700"
    >
        <div className="flex items-center gap-3">
            <div className="text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {icon}
            </div>
            <span className="font-medium text-gray-900 dark:text-white">{title}</span>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:translate-x-1 transition-transform" />
    </button>
);

export default Settings;
