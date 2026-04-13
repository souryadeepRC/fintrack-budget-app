# Authentication Setup Guide

## Overview

This FinTrack Budget mobile app includes a complete authentication system integrated with Appwrite backend. The implementation follows React Native and Redux best practices.

## Architecture

### Layers

1. **Services Layer** (`src/services/`)
   - `auth.service.ts` - Appwrite authentication API calls
   - `appwrite.config.ts` - Appwrite SDK initialization

2. **State Management** (`src/store/`)
   - Redux Toolkit for centralized state management
   - Auth slice with async thunks for login, register, logout

3. **UI Layer** (`src/screens/`)
   - `LoginScreen.tsx` - User login interface
   - `RegisterScreen.tsx` - User registration interface
   - `HomeScreen.tsx` - Authenticated user home screen

4. **Navigation** (`src/navigation/`)
   - `RootNavigator.tsx` - Conditional navigation based on auth state

## Setup Instructions

### 1. Configure Appwrite

Update `src/constants/config.ts` with your Appwrite credentials:

```typescript
export const APPWRITE_CONFIG = {
  ENDPOINT: 'https://cloud.appwrite.io/v1', // or your self-hosted endpoint
  PROJECT_ID: 'your_project_id_here',
};
```

To get your Project ID:
1. Go to [Appwrite Console](https://cloud.appwrite.io)
2. Create a new project or select existing one
3. Go to Settings → Project ID
4. Copy and paste it in the config

### 2. Update Appwrite Config Service

Update `src/services/appwrite.config.ts`:

```typescript
client.setProject('YOUR_PROJECT_ID'); // Replace with your Project ID
```

### 3. Enable Email/Password Authentication

In Appwrite Console:
1. Go to Auth → Settings
2. Ensure Email/Password is enabled
3. Configure email verification settings (optional)

### 4. (Optional) Setup Email Verification

If you want email verification:
1. Go to Auth → Providers → Email
2. Configure SMTP settings
3. Update `auth.service.ts` to include email verification

## Features

### Authentication Flows

#### Login
- Email and password validation
- Session creation with Appwrite
- Automatic redirect to home on success
- Error handling with user feedback

#### Registration
- Name, email, password validation
- Password match verification
- Minimum 8-character password requirement
- Session creation on successful registration
- Automatic redirect to login

#### Logout
- Clear session
- Reset Redux state
- Return to login screen

### Redux State Structure

```typescript
{
  auth: {
    user: {
      $id: string;
      email: string;
      name: string;
    } | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
  }
}
```

### Selectors

Available Redux selectors:
- `selectUser` - Get current user object
- `selectIsAuthenticated` - Get auth status
- `selectIsLoading` - Get loading state
- `selectAuthError` - Get error message

## Usage Examples

### In Components

```typescript
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, selectUser } from '../store/slices/authSlice';

function MyComponent() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const handleLogin = async () => {
    await dispatch(loginUser({
      email: 'user@example.com',
      password: 'password123'
    })).unwrap();
  };

  return (
    <View>
      <Text>{user?.name}</Text>
      <Button onPress={handleLogin} title="Login" />
    </View>
  );
}
```

## Security Considerations

1. **API Keys**: Never hardcode Appwrite API keys in the app
2. **Sessions**: Appwrite handles secure session management
3. **Password**: Always sent over HTTPS (Appwrite Cloud enforces this)
4. **Input Validation**: All inputs are validated before API calls
5. **Error Handling**: Generic error messages to users to prevent info leakage

## Testing Credentials

For development/testing:
1. Use Appwrite console to create test users
2. Or register new accounts through the registration screen

## Extending Authentication

### Add Social Login
1. Enable OAuth in Appwrite console
2. Configure provider credentials
3. Extend `auth.service.ts` with OAuth methods
4. Add OAuth buttons to login screen

### Add Two-Factor Authentication
1. Create new Redux slice for 2FA
2. Add `src/services/2fa.service.ts`
3. Update login flow in `auth.service.ts`
4. Create 2FA verification screen

### Add Password Reset
1. Extend `auth.service.ts` with recovery methods
2. Create password reset screen
3. Handle recovery email flow

## Troubleshooting

### Login/Register fails with "Network Error"
- Check Appwrite endpoint is correct
- Verify network connectivity
- Check Appwrite server status

### "Invalid email or password" on login
- Verify user exists in Appwrite
- Check email/password are correct
- Check session hadn't expired

### App crashes on auth screen
- Verify TypeScript types are compatible
- Check React Navigation version compatibility
- Review console logs for detailed errors

## File Structure

```
src/
├── services/
│   ├── auth.service.ts (Appwrite auth API)
│   └── appwrite.config.ts (SDK initialization)
├── store/
│   ├── index.ts (Redux store config)
│   └── slices/
│       └── authSlice.ts (Auth state & thunks)
├── screens/
│   ├── LoginScreen.tsx
│   ├── RegisterScreen.tsx
│   └── HomeScreen.tsx
├── navigation/
│   └── RootNavigator.tsx (Conditional navigation)
├── hooks/ (Custom hooks, add as needed)
├── components/ (Reusable UI components)
└── constants/
    └── config.ts (Configuration & constants)
```

## Next Steps

1. Configure Appwrite credentials
2. Test login/registration flows
3. Add additional authentication methods as needed
4. Implement user profile features
5. Add budget tracking features to HomeScreen
