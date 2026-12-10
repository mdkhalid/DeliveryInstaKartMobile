import Constants from 'expo-constants';

// Resolution order:
// 1. EXPO_PUBLIC_API_BASE_URL / EXPO_PUBLIC_SOCKET_URL env vars (baked at build time)
// 2. app.json `extra.apiBaseUrl` / `extra.socketUrl`
// 3. localhost fallback (development only)
const ENV = {
  API_BASE_URL:
    process.env.EXPO_PUBLIC_API_BASE_URL ||
    Constants.expoConfig?.extra?.apiBaseUrl ||
    'http://localhost:4000/api/v1',
  SOCKET_URL:
    process.env.EXPO_PUBLIC_SOCKET_URL ||
    Constants.expoConfig?.extra?.socketUrl ||
    'http://localhost:4000',
  APP_NAME: 'InstaKart Delivery',
  CURRENCY: '₹',
} as const;

export default ENV;
