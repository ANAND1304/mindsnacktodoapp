<<<<<<< HEAD
# Mindsnack TODO App

A production-ready TODO application built with React Native, Expo Router, Clerk Authentication, and Supabase.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

Create a `.env.local` file in the root directory:

```bash
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_Y2xpbWJpbmctaW5zZWN0LTc1LmNsZXJrLmFjY291bnRzLmRldiQ
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Setup Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Run the SQL commands from `database-setup.sql` in the Supabase SQL Editor
3. Copy your Project URL and Anon Key to `.env.local`

### 4. Run the App

```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## 📦 Features

- ✅ Clerk Authentication (Email/Password)
- ✅ Protected Routes
- ✅ Task Groups Management
- ✅ TODOs CRUD Operations
- ✅ Auto-sorting Logic
- ✅ Offline Mode with SQLite
- ✅ Background Sync
- ✅ Network Status Indicator
- ✅ Clean, Modern UI

## 🏗️ Project Structure

```
mindsnacktodoapp/
├── app/                    # Expo Router pages
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Entry point
│   ├── (auth)/            # Authentication screens
│   └── (tabs)/            # Main app screens
├── components/            # Reusable components
├── lib/                   # Core logic (database, sync)
├── utils/                 # Helper functions
└── assets/                # Images and fonts
```

## 📱 Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build APK
eas build --platform android --profile preview
```

## 📚 Documentation

See the full documentation in the project files for:
- Database schema
- API integration
- Offline sync strategy
- Component usage

---

Built with ❤️ for Mindsnack Technical Assessment
=======
# mindsnacktodoapp
>>>>>>> bab2f57e92153b8d4d356c5eeb689647828df6a5
