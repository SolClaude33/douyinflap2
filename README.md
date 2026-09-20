# DouyinFlap website

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/odiseo159-9254s-projects/v0-douyin-claim-website)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/qnzm85b1naV)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/odiseo159-9254s-projects/v0-douyin-claim-website](https://vercel.com/odiseo159-9254s-projects/v0-douyin-claim-website)**

### Vercel environment variables

- `NEXT_PUBLIC_TOKEN_ADDRESS`: DouyinFlap token contract address on BNB Chain.
- `NEXT_PUBLIC_TWITTER_URL`: full public X/Twitter profile URL.

The X button falls back to `https://x.com/` when its variable is empty. Redeploy the project after changing either variable because `NEXT_PUBLIC_*` values are embedded during the Next.js build.

## Build your app

Continue building your app on:

**[https://v0.app/chat/qnzm85b1naV](https://v0.app/chat/qnzm85b1naV)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository

## Live Chat (Firebase / Firestore)

The `Video Test` page includes a real-time live chat powered by **Firebase Firestore**.

### Setup

1. Create a Firebase project in the Firebase console.
2. Enable **Cloud Firestore**.
3. Create a `.env.local` file (you can copy `.env.example`) and fill:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
4. Run the dev server:
   - `pnpm dev`

### Firestore data model

- **Collection path**: `liveChats/video-test/messages`
- **Fields**:
  - `text` (string)
  - `senderId` (string)
  - `senderName` (string)
  - `createdAtMs` (number)
  - `createdAt` (server timestamp)

### Minimal Firestore rules (public demo)

If you want a public demo where anyone can read/write messages, you can start with:

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /liveChats/{chatId}/messages/{messageId} {
      allow read: if true;
      allow create: if true;
      allow update, delete: if false;
    }
  }
}
```

For production, you should add authentication and validation (rate limits, message length, etc).