# Hooman - Pet Care Platform

A comprehensive full-stack Next.js 14 application for managing pet care, built with Firebase authentication, Prisma ORM, and Neon Postgres.

## Features

- **Authentication**: Firebase Auth with email/password and Google OAuth
- **Pet Profile Wizard**: 12-step guided setup for comprehensive pet information
- **Dashboard**: Overview of pet health, routines, and care priorities
- **Database**: Prisma ORM with Neon Postgres for data persistence
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: Neon Postgres
- **Authentication**: Firebase Auth
- **UI Components**: shadcn/ui, Radix UI
- **Icons**: Lucide React, React Icons

## Setup Instructions

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Environment Variables

Create a `.env.local` file with the following variables:

\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@neon-host/dbname?sslmode=require"

# Firebase Configuration
FIREBASE_API_KEY="your-firebase-api-key"
FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_STORAGE_BUCKET="your-project.appspot.com"
FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
FIREBASE_APP_ID="your-app-id"
FIREBASE_MEASUREMENT_ID="your-measurement-id"

# Firebase Client Config (JSON string)
NEXT_PUBLIC_FIREBASE_CONFIG='{"apiKey":"your-api-key","authDomain":"your-project.firebaseapp.com","projectId":"your-project-id","storageBucket":"your-project.appspot.com","messagingSenderId":"your-sender-id","appId":"your-app-id","measurementId":"your-measurement-id"}'

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Firebase Admin (for server-side auth verification)
FIREBASE_ADMIN_PRIVATE_KEY="your-firebase-admin-private-key"
FIREBASE_ADMIN_CLIENT_EMAIL="your-firebase-admin-client-email"
\`\`\`

### 3. Database Setup

1. Create a database on [neon.tech](https://neon.tech)
2. Copy the connection string to `DATABASE_URL` in `.env.local`
3. Run database migrations:

\`\`\`bash
npx prisma generate
npx prisma db push
\`\`\`

### 4. Firebase Setup

1. Create a project on [firebase.google.com](https://firebase.google.com)
2. Enable Email/Password and Google authentication
3. Add a web app and copy the configuration
4. Add the configuration to your `.env.local` file

### 5. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit [http://localhost:3000](http://localhost:3000) to see the application.

### 6. Production Build

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   └── profile/           # Protected profile pages
├── components/            # Reusable UI components
├── lib/                   # Utility functions and configurations
├── prisma/               # Database schema and migrations
└── scripts/              # Database setup scripts
\`\`\`

## API Routes

- `POST /api/auth/create-user` - Create user profile
- `POST /api/auth/pet-experience` - Save pet experience
- `POST /api/auth/pet-basics` - Save pet type
- `POST /api/auth/pet-name` - Save pet name
- `POST /api/auth/pet-breed` - Save pet breed
- `POST /api/auth/pet-gender` - Save pet gender
- `POST /api/auth/pet-dob` - Save pet date of birth
- `POST /api/auth/pet-weight` - Save pet weight
- `POST /api/auth/pet-neutered` - Save spay/neuter status
- `POST /api/auth/pet-activity` - Save activity level
- `POST /api/auth/pet-health` - Save health conditions
- `POST /api/auth/pet-priorities` - Save care priorities
- `POST /api/auth/pet-routines` - Save daily routines
- `GET /api/auth/pet-profile` - Fetch complete pet profile

## License

MIT License
