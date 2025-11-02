⚙️ Setup & Run

1️⃣ Clone repository
git clone https://github.com/kushkrrish/slanup-test-frontend.git

2️⃣ Install dependencies
npm install

3️⃣ Run development server
npm run dev

🌐 API Used

OpenStreetMap Nominatim API for converting city names → coordinates
GET https://nominatim.openstreetmap.org/search?format=json&q=<city>

🧮 Core Logic (Distance Calculation)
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

🧭 Example Flow

1-User visits /
2-App requests browser geolocation
3-Fetches events from backend
4-Converts each event’s city → lat/lon using Nominatim
5-Calculates distance between user and event
Displays cards like:

Tech Innovators Meetup
Bangalore, India
3.5 km away

💡 Future Enhancements
1-Add map view using Leaflet / Google Maps API
2-filter by distance radius (e.g. within 10 km)





