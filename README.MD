 # Event Discovery

 ![Vite](https://img.shields.io/badge/bundler-vite-brightgreen) ![React](https://img.shields.io/badge/framework-react-blue) ![TailwindCSS](https://img.shields.io/badge/style-tailwind%20css-teal)

 Minimal client-side React app to discover nearby events.

 ## Quick start

 ```powershell
 git clone https://github.com/kushkrrish/slanup-test-frontend.git
 cd slanup-test-frontend
 npm install
 npm run dev
 ```

 ## Setup & Run

 - `npm install` — install deps
 - `npm run dev` — start dev server
 - `npm run build` — build for production
 - `npm run preview` — preview build

 ## API used

 OpenStreetMap Nominatim — `GET https://nominatim.openstreetmap.org/search?format=json&q=<city>`

 ## Core logic (from `src/utils/geo.js`)

 ```js
 export function toRad(deg) { return (deg * Math.PI) / 180; }

 export function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
   const R = 6371;
   const dLat = toRad(lat2 - lat1);
   const dLon = toRad(lon2 - lon1);
   const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
   return R * c;
 }
 ```

 ## Example Flow

 1. User grants geolocation
 2. App fetches events
 3. Resolve event city → lat/lon via Nominatim
 4. Calculate distance and display sorted cards

 ## Project structure

 - `src/` — React source (pages, api, utils)
 - `public/` — static assets

 ---

 Want badges, screenshots, or a `CONTRIBUTING.md`? Tell me which and I'll add them.
 # Event Discovery

 ![Vite](https://img.shields.io/badge/bundler-vite-brightgreen) ![React](https://img.shields.io/badge/framework-react-blue) ![TailwindCSS](https://img.shields.io/badge/style-tailwind%20css-teal)

 Minimal client-side React app to discover nearby events. The repository already contains the setup and core utilities — this README focuses on the key commands and the exact snippets used in the project.

 ## Table of contents

 - [Quick start](#quick-start)
 - [Setup & Run](#setup--run)
 - [API used](#api-used)
 - [Core logic (distance)](#core-logic-distance)
 - [Example flow & UI card](#example-flow--ui-card)
 - [Future enhancements](#future-enhancements)
 - [Project structure](#project-structure)
 - [Contributing](#contributing)
 - [License](#license)

 ## Quick start

 Clone, install and run the dev server:

 ```powershell
 git clone https://github.com/kushkrrish/slanup-test-frontend.git
 cd slanup-test-frontend
 npm install
 npm run dev
 ```

 npm scripts available (see `package.json`): `dev`, `build`, `preview`, `lint`.

 ## Setup & Run

 1. Install dependencies: `npm install`
 2. Start development server: `npm run dev`
 3. Build for production: `npm run build`
 4. Preview production build: `npm run preview`

 ## API used

 OpenStreetMap Nominatim API (city → coordinates)

 Example request:

 `GET https://nominatim.openstreetmap.org/search?format=json&q=<city>`

 Note: Nominatim enforces rate limits and usage policies — cache results or use a hosted geocoding service for production.

 ## Core logic (distance)

 JavaScript Haversine helper used by the app (kept as-is from `src/utils/geo.js`):

 ```js
 export function toRad(deg) {
   return (deg * Math.PI) / 180;
 }

 export function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
   const R = 6371; // Radius of Earth in km
   const dLat = toRad(lat2 - lat1);
   const dLon = toRad(lon2 - lon1);
   const a =
     Math.sin(dLat / 2) ** 2 +
     Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
     Math.sin(dLon / 2) ** 2;
   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
   return R * c;
 }
 ```

 ## Example flow & UI card

 Typical flow implemented in the app:

 1. User visits `/` and grants browser geolocation permission
 2. App fetches events from backend
 3. If needed, each event's city is resolved to lat/lon via Nominatim
 4. Distance is calculated and events are presented sorted by proximity

 Example event card (UI representation):

 **Tech Innovators Meetup**

 Bangalore, India • 3.5 km away

 ## Future enhancements

 - Add map view (Leaflet / Google Maps)
 - Filter by radius (e.g., within 10 km)
 - Cache geocoding responses to reduce API calls

 ## Project structure (key files)

 - `src/`
   - `App.jsx`, `main.jsx` — app bootstrap
   - `pages/` — `Home.jsx`, `EventPage.jsx`, `createEventPage.jsx`
   - `api/event.js` — API wrapper
   - `utils/geo.js` — distance helpers (Haversine)
 - `public/` — static assets

 ## Contributing

 1. Fork the repo
 2. Create a branch: `git checkout -b feat/my-change`
 3. Commit & push: `git commit -m "feat: ..." && git push`
 4. Open a PR

 Please run `npm run lint` before opening PRs. Add tests for logic changes where practical.

 ## License

 Add a `LICENSE` file (recommended: MIT) to make licensing explicit.

 ---
.

