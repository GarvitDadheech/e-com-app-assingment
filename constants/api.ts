import { Platform } from 'react-native';

const LOCAL_IP = '192.168.1.100';

export const API_BASE =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:5000'
    : Platform.OS === 'ios'
    ? 'http://localhost:5000'
    : `http://${LOCAL_IP}:5000`;

export const API_ENDPOINTS = {
  PRODUCTS: `${API_BASE}/products`,
  PRODUCT_BY_ID: (id: string) => `${API_BASE}/products/${id}`,
};

