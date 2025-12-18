export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.dineandsave.com/v1';

export const COLORS = {
  primary: '#FDE047', // Yellow-300/400 mix
  primaryDark: '#EAB308',
  dark: '#1F2937',
  glass: 'rgba(255, 255, 255, 0.65)',
  glassBorder: 'rgba(255, 255, 255, 0.9)',
};

export const MOCK_USER = {
  id: '1',
  name: 'Sarah Jenkins',
  phone: '+1 (555) 019-2834',
  avatar: 'https://i.pravatar.cc/300?img=5',
  coupons: {
    total: 25,
    used: 13,
    remaining: 12,
  },
  activeDeal: {
    id: 'deal-123',
    title: '50% Off Lunch Set',
    restaurant: 'Golden Spoon Bistro',
    validFrom: '11:00 AM',
    validTo: '2:00 PM',
    expiresIn: '2h',
  }
};
