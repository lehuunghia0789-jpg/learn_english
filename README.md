# Learn English Platform

This is a [Next.js](https://nextjs.org) project for an English learning platform with Firebase authentication and Firestore database.

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Firebase project

### Firebase Setup

1. Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Enable Authentication and Firestore Database in your Firebase project
3. Go to Project Settings > General > Your apps
4. Add a Web app and copy the configuration
5. Create a `.env.local` file in the project root and add your Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Installation and Running

First, install dependencies:

```bash
npm install
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- User authentication with Firebase
- Course and lesson management
- Vocabulary learning with audio pronunciation
- Interactive quizzes (multiple choice and fill-in-the-blank)
- Progress tracking
- Admin panel for content management

## Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend:** Firebase (Authentication, Firestore)
- **Deployment:** Vercel (recommended)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add your Firebase environment variables in Vercel project settings
4. Deploy!

## Alternative: Deploy on Firebase

For Firebase deployment, you have a few options:

### Option 1: Firebase App Hosting (Recommended for Firebase)
- Requires billing to be enabled on your Firebase project
- Supports full Next.js server-side rendering
- Run: `firebase init apphosting`

### Option 2: Static Export to Firebase Hosting (Free)
- Converts the app to a static site
- Limited functionality for dynamic routes
- Requires code modifications for static generation

### Option 3: Firebase Functions + Hosting
- More complex setup
- Requires Firebase Functions for server-side rendering
