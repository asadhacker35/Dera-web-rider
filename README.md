# Dera Shanwari — Rider Delivery App

Live delivery dispatch, GPS map navigation, order status synchronization, and COD cash handover app for Dera Shanwari riders.

## Canonical Firebase Configuration
- **Project ID:** `gen-lang-client-0720723059`
- **Firestore Database ID:** `ai-studio-android-derashan-98dceec4-93fc-4e01-84ca-3f9b56493693`
- **Web App ID:** `1:1062585678016:web:0287b16466c046ec4a1525`

## Features
- Real-time delivery assignment listener scoped to the authenticated rider (`riderId == user.uid`)
- Live status synchronization (`assigned` -> `accepted` -> `arrived_restaurant` -> `picked_up` -> `arrived_customer` -> `delivered` / `completed`)
- COD cash collection & counter handover submission
- Delivery-failed escalation using rule-compliant `bumpedIncomplete` flag
- Updated Workbox precache revisions (`sw.js`) and service worker cache (`dera-offline-app-v11`)

## Local Run & Verification
```bash
npm install
npm run lint
npm run build
npm test
npm start
```
