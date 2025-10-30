# Setup Instructions for Mindsnack TODO App

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Expo CLI (will be installed with dependencies)
- A Supabase account (free tier is fine)
- A Clerk account (free tier is fine)

## 🚀 Step-by-Step Setup

### 1. Extract and Navigate to Project

```bash
# Extract the zip file and navigate into it
cd mindsnacktodoapp
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- Expo SDK 54
- React Native
- Clerk for authentication
- Supabase for database
- SQLite for offline storage
- And all other required packages

### 3. Setup Supabase Database

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in:
   - Project name: mindsnack-todo
   - Database password: (create a strong password)
   - Region: Choose closest to you
4. Wait for project to be created (2-3 minutes)
5. Once created, go to SQL Editor
6. Copy all content from `database-setup.sql` file
7. Paste into SQL Editor and click "Run"
8. You should see "Database setup complete!" message

### 4. Get Supabase Credentials

1. In your Supabase dashboard, go to Settings > API
2. Copy your:
   - Project URL (starts with https://)
   - Anon public key (long string)

### 5. Setup Environment Variables

```bash
# Copy the example file
cp .env.example .env.local

# Edit .env.local and add your Supabase credentials
```

Your `.env.local` should look like:
```
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_Y2xpbWJpbmctaW5zZWN0LTc1LmNsZXJrLmFjY291bnRzLmRldiQ
EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
```

### 6. Start the Development Server

```bash
npm start
```

This will start the Expo development server and show you a QR code.

### 7. Run on Your Device/Emulator

#### Option A: Physical Device (Recommended for testing)

1. Install "Expo Go" app from:
   - iOS: App Store
   - Android: Google Play Store
2. Open Expo Go app
3. Scan the QR code from terminal
4. App will load and run!

#### Option B: Android Emulator

```bash
npm run android
```

(Requires Android Studio and emulator setup)

#### Option C: iOS Simulator (Mac only)

```bash
npm run ios
```

(Requires Xcode installed)

## ✅ Testing the App

1. **Sign Up**: Create a new account with your email
2. **Verify Email**: Check your email for verification code
3. **Create Group**: Go to Groups tab and create your first group
4. **Add TODO**: Go to TODOs tab, click +, and add a todo
5. **Complete TODO**: Tap the checkbox to mark complete
6. **Test Offline**: Turn off WiFi/data and add/edit todos - they'll sync when online

## 🐛 Troubleshooting

### "Cannot find module expo-router"

```bash
npx expo install expo-router
```

### "Metro bundler error"

```bash
npx expo start --clear
```

### "SQLite database not working"

```bash
npx expo install expo-sqlite
```

### "Clerk authentication issues"

Make sure your Clerk key in `.env.local` is correct. The default test key should work, but you can create your own at [clerk.com](https://clerk.com)

## 📱 Building APK for Testing

```bash
# Install EAS CLI globally
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build APK (takes 10-15 minutes)
eas build --platform android --profile preview
```

The APK download link will be shown when build completes!

## 🎉 You're All Set!

The app should now be running successfully. You have a complete, production-ready TODO app with:
- ✅ Authentication
- ✅ Offline mode
- ✅ Cloud sync
- ✅ Task groups
- ✅ Auto-sorting

Enjoy building with it! 🚀
