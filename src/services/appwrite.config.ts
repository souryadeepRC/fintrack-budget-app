import { Client, Account, Databases } from 'appwrite';
import { APPWRITE_CONFIG } from '../constants/config';

// Validate configuration
if (!APPWRITE_CONFIG.PROJECT_ID || APPWRITE_CONFIG.PROJECT_ID === 'YOUR_PROJECT_ID') {
  console.warn(
    'Appwrite Project ID not configured. Please update EXPO_PUBLIC_APPWRITE_PROJECT_ID environment variable or src/constants/config.ts'
  );
}

// Initialize Appwrite client
const client = new Client();

try {
  client
    .setEndpoint(String(APPWRITE_CONFIG.ENDPOINT))
    .setProject(String(APPWRITE_CONFIG.PROJECT_ID));
} catch (error) {
  console.error('Failed to initialize Appwrite client:', error);
}

export const account = new Account(client);
export const databases = new Databases(client);

export default client;
