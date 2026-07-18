# Road Wallet

A simple trip-expense tracker and splitter. Add travelers, log who paid for what,
and Road Wallet automatically calculates who owes whom to settle up evenly.

## Features
- Add/remove travelers on a trip
- Log expenses with category, amount, and who paid
- Automatically splits the total evenly across all travelers
- Shows each traveler's balance: what they owe, or what they're owed back
- Data is stored in Firebase Realtime Database, so it syncs live across devices
- Installable as a home-screen app (PWA) on mobile

## Project structure
```
/
├── index.html          # Main app page
├── style.css           # Styling
├── index.js            # App logic + Firebase integration
├── manifest.json        # Web app manifest (installability)
├── service-worker.js    # Minimal service worker (installability)
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

## Running locally
Because this app uses ES module imports (Firebase), it needs to be served over
HTTP rather than opened directly as a file. From the project folder:

```bash
npx serve .
```

Then open the local URL it gives you in your browser.

## Installing to your home screen
1. Open the deployed site (see Deployment below) on your phone.
2. **Android (Chrome):** tap the menu (⋮) → "Add to Home screen" / "Install app".
3. **iOS (Safari):** tap the Share icon → "Add to Home Screen".

## Deployment
This app is deployed via Netlify, connected to this GitHub repository. Any
push to the main branch will automatically redeploy the live site.

## Tech stack
- Vanilla JavaScript (ES modules)
- Firebase Realtime Database
- Netlify (hosting)
