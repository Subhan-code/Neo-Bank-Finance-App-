
import React, { useState, useEffect } from 'react';
import { AppScreen } from './types';
import Dashboard from './components/Dashboard';
import AddMoney from './components/AddMoney';
import Profile from './components/Profile';
import AddCard from './components/AddCard';
import BottomNav from './components/BottomNav';
import Onboarding from './components/Onboarding';
import Settings from './components/Settings';
import MapScreen from './components/MapScreen';
import TransferScreen from './components/TransferScreen';
import { useApp } from './context/AppContext';
import Toast from './components/Shared/Toast';

const App: React.FC = () => {
  const { isOnboarded, completeOnboarding, toast, hideToast } = useApp();
  // Initialize screen based on onboarding status
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(
    isOnboarded ? AppScreen.DASHBOARD : AppScreen.ONBOARDING
  );

  // Effect to handle logout redirection
  useEffect(() => {
    if (!isOnboarded) {
        setCurrentScreen(AppScreen.ONBOARDING);
    }
  }, [isOnboarded]);

  const handleOnboardingComplete = () => {
    completeOnboarding();
    setCurrentScreen(AppScreen.DASHBOARD);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.ONBOARDING:
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case AppScreen.DASHBOARD:
        return <Dashboard onNavigate={setCurrentScreen} />;
      case AppScreen.ADD_MONEY:
        return <AddMoney onBack={() => setCurrentScreen(AppScreen.DASHBOARD)} />;
      case AppScreen.ADD_CARD:
        return <AddCard onBack={() => setCurrentScreen(AppScreen.DASHBOARD)} />;
      case AppScreen.PROFILE:
        return <Profile />;
      case AppScreen.SETTINGS:
        return <Settings onBack={() => setCurrentScreen(AppScreen.DASHBOARD)} />;
      case AppScreen.MAP:
        return <MapScreen />;
      case AppScreen.TRANSFER:
        return <TransferScreen />;
      default:
        return <Dashboard onNavigate={setCurrentScreen} />;
    }
  };

  // Hide bottom nav on full-screen flows like Add Money, Add Card, or Onboarding
  const shouldShowBottomNav = ![
    AppScreen.ADD_MONEY, 
    AppScreen.ADD_CARD,
    AppScreen.ONBOARDING,
    AppScreen.SETTINGS
  ].includes(currentScreen);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex justify-center items-center p-4 sm:p-8 font-sans transition-colors duration-300">
      {/* Mobile Device Simulator Container */}
      <div className="w-full max-w-md h-[850px] bg-white dark:bg-black sm:rounded-[2.5rem] rounded-none shadow-2xl overflow-hidden relative border-8 border-gray-900 dark:border-gray-800 sm:border-gray-200 dark:sm:border-gray-800 flex flex-col transition-colors duration-300">
        
        {/* Dynamic Island / Notch simulator (Visual only for desktop feel) */}
        {currentScreen !== AppScreen.ONBOARDING && (
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-2xl z-50 sm:block hidden"></div>
        )}
        
        {/* Toast Notification */}
        <Toast 
            message={toast.message} 
            type={toast.type} 
            isVisible={toast.isVisible} 
            onClose={hideToast} 
        />

        <main className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 dark:bg-black relative h-full transition-colors duration-300">
            {renderScreen()}
        </main>

        {shouldShowBottomNav && (
            <BottomNav 
                currentScreen={currentScreen} 
                onNavigate={setCurrentScreen} 
            />
        )}
      </div>
    </div>
  );
};

export default App;
