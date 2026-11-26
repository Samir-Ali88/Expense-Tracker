# NoirLedger — Mobile-First Personal Expense Tracker

A private, offline-first personal expense tracker built with **React (Vite)**, **Tailwind CSS**, **Firebase Auth & Firestore**, **Recharts**, and **PWA (`vite-plugin-pwa`)**. Designed mobile-first (360–430px) with a classy Navy & Black glassmorphic dark mode and cool-white light mode.

---

## 1. Install Node.js & Run Locally

1. Download and install **Node.js (LTS version)** from [nodejs.org](https://nodejs.org/).
2. Unzip this project folder and open it in **VS Code** (or your terminal).
3. Open a terminal inside the project folder and install dependencies:
   ```bash
   npm install
   ```
4. Complete **Steps 2–4** below to connect Firebase, then start the development server:
   ```bash
   npm run dev
   ```
5. Open the URL shown in your terminal (usually `http://localhost:5173`).

---

## 2. Create Your Firebase Project & Enable Auth + Firestore

1. Go to [console.firebase.google.com](https://console.firebase.google.com/) and click **Add project**.
2. Enter a project name (e.g., `noirledger`), continue, and create the project (Google Analytics is optional).
3. **Enable Authentication:**
   - In the left menu, click **Build -> Authentication -> Get started**.
   - Under **Sign-in method**, click **Email/Password**, toggle **Enable**, and click **Save**.
   - Click **Add new provider -> Google**, toggle **Enable**, select your support email, and click **Save**.
4. **Enable Firestore Database:**
   - In the left menu, click **Build -> Firestore Database -> Create database**.
   - Choose a location close to you and start in **Production mode**, then click **Create**.
5. **Get Your Web App Config:**
   - Click the gear icon next to **Project Overview -> Project settings**.
   - Scroll to **Your apps**, click the **`</>` (Web)** icon, register the app (e.g., `noirledger-web`), and copy the `firebaseConfig` values.

---

## 3. Set Up `.env`

1. In the project root, make a copy of `.env.example` and rename it to `.env`.
2. Paste your Firebase values into `.env`:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project
   VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
   VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
   ```
3. Save `.env` and restart `npm run dev` if it was already running. (Never commit `.env` to GitHub — it is already in `.gitignore`.)

---

## 4. Paste the Firestore Security Rules

1. Open `firestore.rules` in this project and copy its entire contents.
2. In Firebase Console, go to **Build -> Firestore Database -> Rules**.
3. Replace the default rules with the copied rules and click **Publish**.
4. This ensures every user can **only** read and write their own private data under `users/{uid}`.

---

## 5. Test Offline Mode in Chrome DevTools

1. Sign in to the app in Google Chrome and let your transactions load once.
2. Press `F12` (or `Cmd + Option + I` on Mac) to open **Chrome DevTools**.
3. Go to the **Network** tab and change **No throttling** to **Offline**.
4. Notice the header badge changes to **Offline**.
5. Add or edit a transaction:
   - The UI saves immediately without freezing.
   - The new/edited transaction displays a **"Not synced"** badge.
6. Switch **Offline** back to **No throttling**:
   - The header changes to **Syncing** and then **Online**.
   - Firestore automatically syncs your queued changes and removes the **"Not synced"** badge.

---

## 6. Push to GitHub

1. Create a new empty repository on [github.com](https://github.com/new) (do not initialize with README).
2. Run these commands inside your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NoirLedger expense tracker"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

---

## 7. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com/), sign in with GitHub, and click **Add New -> Project**.
2. Import your GitHub repository. Vercel auto-detects **Vite**.
3. Before clicking Deploy, expand **Environment Variables** and add all 6 `VITE_FIREBASE_*` keys from your `.env` file.
4. Click **Deploy**.
5. **Important — Authorize your Vercel domain in Firebase:**
   - Copy your live Vercel domain (e.g., `your-app.vercel.app`).
   - In Firebase Console, go to **Authentication -> Settings -> Authorized domains -> Add domain**.
   - Paste your Vercel domain and click **Add**. (Required for Google Sign-In to work!)

---

## 8. Install on a Phone as a PWA

- **Android (Chrome):**
  1. Open your deployed Vercel URL in Chrome.
  2. Tap the **three-dot menu** (top-right) -> **Install app** (or **Add to Home screen**).
  3. Confirm **Install**. It will appear on your home screen like a native app.
- **iPhone (Safari):**
  1. Open your deployed Vercel URL in **Safari**.
  2. Tap the **Share** button (square with upward arrow at the bottom).
  3. Scroll down and tap **Add to Home Screen** -> **Add**.

---

## 9. How to Customize

- **App Name, Creator Name, Bio & Contact Info:** Open `src/utils/appConfig.js` and replace all `[PLACEHOLDER]` values.
- **Accent Color & Fonts:** Edit `tailwind.config.js` (`accent.DEFAULT` `#5B8CFF`, `accent.deep` `#2F4FD8`) and `src/index.css` (`.btn-primary`, dark/light background gradients).
- **App Icons:** Replace the PNG files inside `public/` (`pwa-192x192.png`, `pwa-512x512.png`, `apple-touch-icon.png`, `favicon.png`).
- **Default Categories:** Edit `src/utils/categories.js`.

---

## 10. Common Errors & Fixes

| Error | Cause & Fix |
| --- | --- |
| `auth/unauthorized-domain` | Add your Vercel domain (or `localhost`) in Firebase Console -> Authentication -> Settings -> Authorized domains. |
| `Missing or insufficient permissions` | Publish the rules from `firestore.rules` in Firebase Console -> Firestore Database -> Rules. |
| Blank white screen after deploying on Vercel | Verify all 6 `VITE_FIREBASE_*` variables are added in Vercel Project Settings -> Environment Variables, then redeploy. |
| Refreshing `/transactions` or `/reports` gives 404 | Make sure `vercel.json` is present in the root folder (included in this ZIP). |
| PWA not updating after new deploy | Close all open tabs of the app and reopen, or clear site data in browser settings. |
