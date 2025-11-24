import { LucideIcon } from 'lucide-react';

export interface Transaction {
  id: string;
  merchant: string;
  date: string;
  amount: number;
  cashback?: number;
  category: string;
  icon?: LucideIcon;
}

export interface CardData {
  id: string;
  last4: string;
  balance: number;
  type: 'visa' | 'mastercard';
  variant: 'neon' | 'dark' | 'white';
  expiry: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  avatarUrl: string;
}

export enum AppScreen {
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  ADD_MONEY = 'ADD_MONEY',
  PROFILE = 'PROFILE',
  MAP = 'MAP',
  TRANSFER = 'TRANSFER',
  ADD_CARD = 'ADD_CARD',
  SETTINGS = 'SETTINGS'
}