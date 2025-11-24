
import React, { useState } from 'react';
import { MapPin, Navigation, Search, Loader } from 'lucide-react';
import { useApp } from '../context/AppContext';

const MapScreen: React.FC = () => {
  const { showToast } = useApp();
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
        setIsScanning(false);
        showToast('Found 3 ATMs in your area', 'success');
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full pb-24 animate-fade-in bg-gray-50 dark:bg-black transition-colors duration-300 relative overflow-hidden">
      {/* Mock Map Background */}
      <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 opacity-50 z-0">
        <div className="w-full h-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center opacity-20 dark:opacity-10"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 p-6 pt-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">ATM Locator</h1>
        <div className="bg-white dark:bg-gray-900 p-3 rounded-xl shadow-lg flex items-center gap-3">
            <Search className="w-5 h-5 text-gray-400" />
            <input 
                type="text" 
                placeholder="Search location..." 
                className="bg-transparent outline-none flex-1 text-gray-900 dark:text-white"
            />
        </div>
      </div>

      {/* Interactive Elements */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
        <div className="relative">
            <div className={`w-32 h-32 rounded-full border-4 border-blue-500/30 flex items-center justify-center ${isScanning ? 'animate-ping' : ''}`}></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)]"></div>
            </div>
            {/* Pins */}
            {!isScanning && (
                <>
                    <MapPin className="absolute -top-10 -left-12 w-8 h-8 text-red-500 animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <MapPin className="absolute top-12 -right-16 w-8 h-8 text-red-500 animate-bounce" style={{ animationDelay: '0.3s' }} />
                    <MapPin className="absolute bottom-10 left-10 w-8 h-8 text-red-500 animate-bounce" style={{ animationDelay: '0.5s' }} />
                </>
            )}
        </div>
        
        <div className="mt-12">
             <button 
                onClick={handleScan}
                disabled={isScanning}
                className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full font-bold shadow-xl flex items-center gap-2 active:scale-95 transition-transform hover:bg-gray-800 dark:hover:bg-gray-200"
             >
                {isScanning ? <Loader className="w-5 h-5 animate-spin" /> : <Navigation className="w-5 h-5" />}
                {isScanning ? 'Scanning Area...' : 'Scan for ATMs'}
             </button>
        </div>
      </div>
    </div>
  );
};

export default MapScreen;
