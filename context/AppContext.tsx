
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, Transaction, CardData } from '../types';
import { CURRENT_USER, MOCK_TRANSACTIONS, MY_CARDS } from '../constants';
import { ToastType } from '../components/Shared/Toast';

interface AppContextType {
  user: UserProfile;
  updateUser: (updated: Partial<UserProfile>) => void;
  transactions: Transaction[];
  cards: CardData[];
  balance: number;
  addMoney: (amount: number, source: string) => void;
  addCard: (card: Omit<CardData, 'id' | 'balance' | 'last4'>) => void;
  isOnboarded: boolean;
  completeOnboarding: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  logout: () => void;
  toast: { message: string; type: ToastType; isVisible: boolean };
  showToast: (message: string, type?: ToastType) => void;
  hideToast: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children?: ReactNode }) => {
  // Initialize state from localStorage or fall back to constants
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('neobank_user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('neobank_transactions');
    return saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
  });

  const [cards, setCards] = useState<CardData[]>(() => {
    const saved = localStorage.getItem('neobank_cards');
    return saved ? JSON.parse(saved) : MY_CARDS;
  });

  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem('neobank_balance');
    return saved ? parseFloat(saved) : 3200.00;
  });

  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    return localStorage.getItem('neobank_onboarded') === 'true';
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('neobank_theme') === 'dark';
  });

  const [toast, setToast] = useState<{ message: string; type: ToastType; isVisible: boolean }>({
    message: '',
    type: 'info',
    isVisible: false
  });

  // Persistence
  useEffect(() => {
    localStorage.setItem('neobank_user', JSON.stringify(user));
    localStorage.setItem('neobank_transactions', JSON.stringify(transactions));
    localStorage.setItem('neobank_cards', JSON.stringify(cards));
    localStorage.setItem('neobank_balance', balance.toString());
    localStorage.setItem('neobank_onboarded', isOnboarded.toString());
    localStorage.setItem('neobank_theme', isDarkMode ? 'dark' : 'light');
    
    // Apply class to document
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [user, transactions, cards, balance, isOnboarded, isDarkMode]);

  const updateUser = (updated: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updated }));
    showToast('Profile updated successfully', 'success');
  };

  const addMoney = (amount: number, source: string) => {
    setBalance(prev => prev + amount);
    
    const newTx: Transaction = {
      id: Date.now().toString(),
      merchant: source,
      date: new Date().toLocaleString('en-US', { month: 'long', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      amount: amount,
      category: 'Income'
    };
    
    setTransactions(prev => [newTx, ...prev]);
  };

  const addCard = (cardData: Omit<CardData, 'id' | 'balance' | 'last4'>) => {
    // Generate a random last4 for the demo
    const randomLast4 = Math.floor(1000 + Math.random() * 9000).toString();
    
    const newCard: CardData = {
      ...cardData,
      id: `c${Date.now()}`,
      balance: 0,
      last4: randomLast4
    };
    
    setCards(prev => [...prev, newCard]);
    showToast('New card created!', 'success');
  };

  const completeOnboarding = () => {
    setIsOnboarded(true);
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const logout = () => {
    setIsOnboarded(false);
    // Optional: Reset other state if desired
    showToast('Logged out successfully', 'info');
  };

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      updateUser, 
      transactions, 
      cards, 
      balance, 
      addMoney, 
      addCard,
      isOnboarded,
      completeOnboarding,
      isDarkMode,
      toggleTheme,
      logout,
      toast,
      showToast,
      hideToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
