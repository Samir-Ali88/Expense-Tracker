# SOLO — Personal Expense Tracker PWA

A responsive, dark-mode personal expense tracker and Progressive Web App (PWA) built with **React**, **Tailwind CSS**, **Recharts**, and **Firebase**. Designed for fast daily tracking on desktop and mobile devices.

**Live Demo:** [https://expense-tracker-three-tan-52.vercel.app/](https://expense-tracker-three-tan-52.vercel.app/)

## Features

- **Dark-Mode Aesthetic & Typography:** Crafted around a deep dark palette (`#0a0a0f`) and clean **Inter** typography.
- **Responsive Navigation:** Persistent sidebar on desktop alongside streamlined navigation for mobile screens.
- **Interactive Charts:** Expense and category breakdowns powered by **Recharts** (including custom tooltip styling).
- **Firebase Authentication & Cloud Sync:** User sign-in and user-scoped data access so each user only reads and writes their own records.
- **Installable Mobile Experience:** Hosted on Vercel over HTTPS so you can open it on your phone browser and add it to your home screen.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Charts:** Recharts
- **Backend / Auth / Database:** Firebase Authentication & Cloud Firestore
- **Deployment:** Vercel

## Environment Variables

Create a `.env` file in the project root with your Firebase configuration keys:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
