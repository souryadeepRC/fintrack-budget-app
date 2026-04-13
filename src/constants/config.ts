/**
 * Appwrite Configuration
 * Update these values with your Appwrite project credentials
 */

export const APPWRITE_CONFIG = {
  // Your Appwrite project endpoint
  ENDPOINT: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1',

  // Your Appwrite project ID (get from Appwrite console)
  PROJECT_ID: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || 'YOUR_PROJECT_ID',

  // Optional: Database ID for storing user data
  DATABASE_ID: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID || '',
};

// API timeout in milliseconds
export const API_TIMEOUT = 30000;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  EMAIL_EXISTS: 'Email already exists.',
  WEAK_PASSWORD: 'Password is too weak.',
  INVALID_EMAIL: 'Invalid email format.',
};
