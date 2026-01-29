# Expense Tracker

A modern expense tracking web application built with Next.js, Firebase, and Tailwind CSS.

## Features

- 🔐 Google Authentication
- 💰 Create and manage expenses
- 📊 Visualize expenses with charts
- 📅 Filter expenses by date and category
- 🎨 Modern, responsive UI

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Google Authentication
   - Create a Firestore database
   - Copy your Firebase config to `.env.local`

3. Create `.env.local` file:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `app/` - Next.js app router pages
- `components/` - React components
- `lib/` - Utility functions and Firebase config
- `types/` - TypeScript type definitions
