# Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A Google account for Firebase

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Firebase Setup

### 2.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard

### 2.2 Enable Google Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Click on **Google** provider
3. Enable it and set your project support email
4. Click **Save**

### 2.3 Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (we'll update rules later)
4. Select a location for your database
5. Click **Enable**

### 2.4 Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to **Your apps** section
3. Click the **Web** icon (`</>`) to add a web app
4. Register your app (you can skip hosting for now)
5. Copy the Firebase configuration object

### 2.5 Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Open `.env.local` and fill in your Firebase credentials:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

### 2.6 Deploy Firestore Security Rules

1. Install Firebase CLI (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   firebase init firestore
   ```
   - Select your Firebase project
   - Use the existing `firestore.rules` file

4. Deploy the rules:
   ```bash
   firebase deploy --only firestore:rules
   ```

Alternatively, you can manually copy the rules from `firestore.rules` and paste them in Firebase Console under **Firestore Database** > **Rules**.

## Step 3: Run the Application

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## Step 4: First Use

1. Open the application in your browser
2. Click "Sign in with Google"
3. Authorize the application
4. You'll be redirected to the dashboard
5. Create your first expense!

## Troubleshooting

### Firebase Configuration Errors

- Make sure all environment variables are prefixed with `NEXT_PUBLIC_`
- Restart the dev server after changing `.env.local`
- Verify your Firebase credentials are correct

### Authentication Issues

- Ensure Google Authentication is enabled in Firebase Console
- Check that your domain is authorized (localhost is allowed by default)
- Clear browser cache and cookies

### Firestore Permission Errors

- Verify Firestore security rules are deployed
- Check that you're authenticated before accessing expenses
- Ensure the rules match the structure in `firestore.rules`

### Build Errors

- Make sure all dependencies are installed: `npm install`
- Check Node.js version: `node --version` (should be 18+)
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

## Project Structure

```
expense-tracker/
├── app/                    # Next.js app router pages
│   ├── dashboard/         # Dashboard with charts
│   ├── expenses/          # Expense management pages
│   └── page.tsx           # Landing/login page
├── components/            # React components
│   ├── auth/              # Authentication components
│   ├── expenses/          # Expense-related components
│   └── layout/            # Layout components (Navbar)
├── lib/                   # Utility functions
│   ├── firebase.ts       # Firebase initialization
│   ├── auth.ts           # Authentication helpers
│   └── expenses.ts       # Firestore operations
├── types/                 # TypeScript type definitions
└── firestore.rules       # Firestore security rules
```

## Features

- ✅ Google Authentication
- ✅ Create, Read, Update, Delete expenses
- ✅ Expense visualization with charts
- ✅ Filter and sort expenses
- ✅ Category-based organization
- ✅ Real-time updates
- ✅ Responsive design

## Next Steps

- Customize expense categories in `types/expense.ts`
- Add more chart types in `components/expenses/ExpenseCharts.tsx`
- Customize styling in `tailwind.config.ts`
- Add export functionality for expenses
- Implement expense budgets and alerts
