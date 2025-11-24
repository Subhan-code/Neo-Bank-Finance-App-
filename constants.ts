import { Transaction, CardData, UserProfile } from './types';

export const CURRENT_USER: UserProfile = {
  name: "Terry",
  email: "terry.williams@example.com",
  phone: "+1 (555) 123-4567",
  address: "123 Innovation Dr, Tech City, CA",
  avatarUrl: "https://picsum.photos/200/200"
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    merchant: 'Starbucks Coffee',
    date: 'October 17, 09:00 PM',
    amount: -44.80,
    cashback: 1.65,
    category: 'Food & Drink'
  },
  {
    id: '2',
    merchant: 'Apple Store',
    date: 'October 15, 02:30 PM',
    amount: -999.00,
    cashback: 29.50,
    category: 'Electronics'
  },
  {
    id: '3',
    merchant: 'Uber Trip',
    date: 'October 14, 08:15 AM',
    amount: -24.50,
    category: 'Transport'
  },
  {
    id: '4',
    merchant: 'Salary Deposit',
    date: 'October 01, 09:00 AM',
    amount: 3200.00,
    category: 'Income'
  }
];

export const MY_CARDS: CardData[] = [
  {
    id: 'c1',
    last4: '4568',
    balance: 3200.00,
    type: 'visa',
    variant: 'neon',
    expiry: '12/26'
  },
  {
    id: 'c2',
    last4: '8892',
    balance: 150.50,
    type: 'mastercard',
    variant: 'dark',
    expiry: '09/25'
  },
  {
    id: 'c3',
    last4: '1234',
    balance: 5000.00,
    type: 'visa',
    variant: 'white',
    expiry: '01/28'
  }
];