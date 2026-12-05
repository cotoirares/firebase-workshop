# Firebase Workshop: Build, Deploy, Scale!

Starter project for the **Intro to Firebase** workshop at DevFest Cluj-Napoca 2026.
Please come with this repo already cloned and running on your laptop.

## Prerequisites

- Node.js 20+ (`node -v`)
- npm (`npm -v`)
- Git (`git --version`)
- Firebase CLI: `npm install -g firebase-tools`, then check with `firebase --version`
- A code editor (VS Code recommended)
- A Google account (for the [Firebase console](https://console.firebase.google.com))

## Setup

```bash
git clone https://github.com/cotoirares/firebase-workshop.git
cd firebase-workshop
npm install
npm run dev
```

Open <http://localhost:5173>. You should see a small form with email/password fields and Sign up / Sign in buttons. The buttons don't do anything yet. That's what we'll build together.

## What we'll build

1. Create a Firebase project and register a web app
2. Connect the app (`src/firebase.js`)
3. Sign up / sign in / sign out with **Firebase Authentication**
4. Send messages to **Cloud Firestore**
5. Show messages live with `onSnapshot`
6. Protect the data with **Security Rules** (`firestore.rules`)
7. Deploy to **Firebase Hosting** with `npm run deploy`

## Project layout

```
index.html        UI (auth form + message wall)
src/firebase.js   Firebase initialisation (you paste your config here)
src/main.js       App logic (we write this during the workshop)
firestore.rules   Security Rules for the messages collection
firebase.json     Hosting + Firestore config for the Firebase CLI
```
