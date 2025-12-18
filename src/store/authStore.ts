import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { MOCK_USER } from '../utils/constants';

interface User {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  coupons: {
    total: number;
    used: number;
    remaining: number;
  };
  activeDeal: {
    id: string;
    title: string;
    restaurant: string;
    validFrom: string;
    validTo: string;
    expiresIn: string;
  };
}

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  isLoading: boolean;
  login: (phone: string, pin: string) => Promise<void>;
  logout: () => Promise<void>;
  verifyOTP: (code: string) => Promise<boolean>;
  deductCoupon: () => void;
}

// Mock secure storage wrapper for web compatibility if needed, 
// strictly uses expo-secure-store on mobile
const saveToken = async (token: string) => {
  try {
    await SecureStore.setItemAsync('auth_token', token);
  } catch (e) {
    console.error('Error saving token', e);
  }
};

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: false,
  token: null,
  user: null,
  isLoading: false,

  login: async (phone, pin) => {
    set({ isLoading: true });
    // Simulate API Call
    return new Promise((resolve) => {
      setTimeout(async () => {
        const mockToken = 'jwt-token-xyz';
        await saveToken(mockToken);
        set({ 
          isAuthenticated: true, 
          token: mockToken, 
          user: MOCK_USER,
          isLoading: false 
        });
        resolve();
      }, 1500);
    });
  },

  verifyOTP: async (code) => {
    set({ isLoading: true });
    return new Promise((resolve) => {
      setTimeout(() => {
        set({ isLoading: false });
        resolve(code === '1234'); // Mock validation
      }, 1500);
    });
  },

  logout: async () => {
    await SecureStore.deleteItemAsync('auth_token');
    set({ isAuthenticated: false, token: null, user: null });
  },

  deductCoupon: () => {
    const user = get().user;
    if (user) {
      set({
        user: {
          ...user,
          coupons: {
            ...user.coupons,
            used: user.coupons.used + 1,
            remaining: user.coupons.remaining - 1,
          }
        }
      });
    }
  }
}));