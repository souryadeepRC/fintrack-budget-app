# Bug Fix: Java.lang.String Cannot Be Cast to java.lang.Boolean

## Issue
App was crashing on Android with error: `java.lang.String cannot be cast to java.lang.Boolean`

## Root Causes & Fixes

### 1. **Removed `newArchEnabled` flag from app.json** ✅
**Problem**: The `"newArchEnabled": true` flag was causing type casting issues with older Expo/React Native versions on Android.
**Fix**: Removed this line from app.json

**File Changed**: `app.json`
```json
- "newArchEnabled": true,  // REMOVED - causes casting errors
```

---

### 2. **Fixed Environment Variables in config.ts** ✅
**Problem**: Environment variables were being passed directly without defaults or type coercion, causing undefined or type mismatches.
**Fix**: Added default values and explicit string conversion

**File Changed**: `src/constants/config.ts`
```typescript
// BEFORE (problematic)
ENDPOINT: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,  // undefined if not set
PROJECT_ID: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,

// AFTER (fixed)
ENDPOINT: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1',
PROJECT_ID: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || 'YOUR_PROJECT_ID',
DATABASE_ID: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID || '',
```

---

### 3. **Fixed Appwrite Client Initialization** ✅
**Problem**: Missing error handling and validation during client setup.
**Fix**: Added validation, error handling, and explicit string conversion

**File Changed**: `src/services/appwrite.config.ts`
```typescript
// Added validation
if (!APPWRITE_CONFIG.PROJECT_ID || APPWRITE_CONFIG.PROJECT_ID === 'YOUR_PROJECT_ID') {
  console.warn('Appwrite Project ID not configured...');
}

// Added type coercion and error handling
try {
  client
    .setEndpoint(String(APPWRITE_CONFIG.ENDPOINT))    // ✅ Explicit string conversion
    .setProject(String(APPWRITE_CONFIG.PROJECT_ID));
} catch (error) {
  console.error('Failed to initialize Appwrite client:', error);
}
```

---

### 4. **Fixed Appwrite SDK Method Calls** ✅
**Problem**: Using incorrect method signatures that don't match Appwrite SDK v1.x

**File Changed**: `src/services/auth.service.ts`

#### a) Registration method
```typescript
// BEFORE (wrong signature)
const response = await account.create({
  userId: "unique()",
  email: credentials.email,
  password: credentials.password,
  name: credentials.name,
});

// AFTER (correct)
const response = await account.create(
  ID.unique(),
  credentials.email,
  credentials.password,
  credentials.name
);
```

#### b) Login method
```typescript
// BEFORE (wrong - object syntax)
await account.createEmailPasswordSession({
  email: credentials.email,
  password: credentials.password,
});

// AFTER (correct - positional parameters)
await account.createEmailPasswordSession(
  credentials.email,
  credentials.password
);
```

#### c) Logout method
```typescript
// BEFORE (wrong method)
await account.deleteSessions();

// AFTER (correct)
await account.deleteSession('current');
```

---

## Files Modified

| File | Change | Status |
|------|--------|--------|
| `app.json` | Removed `newArchEnabled` | ✅ Fixed |
| `src/constants/config.ts` | Added defaults & string conversion | ✅ Fixed |
| `src/services/appwrite.config.ts` | Added validation & error handling | ✅ Fixed |
| `src/services/auth.service.ts` | Fixed SDK method calls | ✅ Fixed |

## New Files Added

| File | Purpose |
|------|---------|
| `.env.example` | Template for environment variables |

---

## Setup Instructions

### 1. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Update `.env` with your Appwrite credentials:
```env
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_project_id_here
EXPO_PUBLIC_APPWRITE_DATABASE_ID=
```

### 2. Get Your Appwrite Project ID
1. Log in to [Appwrite Cloud Console](https://cloud.appwrite.io)
2. Create or select a project
3. Go to **Settings** → **Project ID**
4. Copy and paste into `.env`

### 3. Rebuild & Run
```bash
# Clear build cache
expo start --clear

# Or for Android specifically
expo start --android
```

---

## Testing

### Test Registration
1. Open the app
2. Go to "Sign Up"
3. Enter: Name, Email, Password (min 8 chars)
4. Should create account and auto-login

### Test Login
1. Open "Login" screen
2. Enter registered email & password
3. Should show home screen with user info

### Test Logout
1. From home screen tap "Logout"
2. Should return to login screen

---

## Troubleshooting

**Still seeing casting error?**
1. Clear Expo cache: `expo start --clear`
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Restart metro bundler
4. Rebuild: `expo start --android`

**Appwrite Project ID not found?**
1. Ensure you've set `EXPO_PUBLIC_APPWRITE_PROJECT_ID` in `.env`
2. Check you're using `EXPO_PUBLIC_` prefix (important!)
3. Reload app: `expo start --clear`

**Auth methods not found?**
1. Update Appwrite SDK: `npm install appwrite@latest`
2. Check node_modules/appwrite/package.json version
3. Ensure using v13.0.0 or higher

---

## Summary
✅ All Appwrite SDK method calls now use correct v1.x signatures
✅ Environment variables properly configured with defaults
✅ Removed problematic React Native New Architecture flag
✅ Added proper error handling and validation
✅ App should now run without casting errors
