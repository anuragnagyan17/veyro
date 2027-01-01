# Veyro

A full-stack real-time ride-hailing platform built with React, Node.js, Express, MongoDB, Socket.IO, and Google Maps APIs for riders and captains (drivers).

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8-010101?logo=socket.io&logoColor=white)
![Google Maps](https://img.shields.io/badge/Google_Maps-Routes_%26_Places-4285F4?logo=googlemaps&logoColor=white)

---

## Live Demo & Screenshots

- **Live Demo:** `[ADD LIVE DEMO LINK]`
- **Rider Flow Screenshot / GIF:** `[ADD SCREENSHOT]`
- **Captain Dashboard Screenshot / GIF:** `[ADD SCREENSHOT]`

---

## Key Features

- **JWT-Based Auth with Role-Separated Access Control & Token Blacklisting:** Separate registration, login, profile, and logout flows for Users (`/users/*`) and Captains (`/captains/*`), guarded by `authUser` / `authCaptain` middleware, `bcrypt` password hashing, and MongoDB-backed token blacklisting (`BlacklistToken`).
- **Real-Time Ride Dispatch & Lifecycle via Socket.IO:** Captains emit live GPS coordinates every 10 seconds (`update-location-captain`); creating a ride queries captains within radius (`$geoWithin` / `$centerSphere`) and dispatches `new-ride`, `ride-confirmed`, `ride-started`, and `ride-ended` events directly to the target socket ID.
- **OTP-Verified Ride Start:** Rides generate a 4-digit cryptographic OTP (`crypto.randomInt`) on creation; captains must submit the matching OTP via `GET /rides/start-ride` to transition a ride from `accepted` to `ongoing`.
- **Google Maps Geocoding, Routes, Places & Live Tracking:** Address autocomplete (`Places API (New)`), driving distance/duration (`Routes API`), geocoding (`Geocoding API`), and live map tracking (`@react-google-maps/api` with `navigator.geolocation.watchPosition` + 10s polling).
- **Dynamic Fare Calculation & Per-Captain Earnings Tracking:** Computes `auto`, `car`, and `bike` fares from distance and duration; completing a ride increments the captain's `totalEarnings`, `totalTrips`, and `hoursOnline` in MongoDB.
- **GSAP-Animated Mobile-First UI:** Smooth slide-up/slide-down panels for location search, vehicle selection, ride confirmation, driver matching, and active ride views.

---

## Tech Stack Breakdown

- **Frontend:** React 19, Vite 8, React Router DOM 7, Tailwind CSS 4, GSAP (`@gsap/react`), Remixicon, `@react-google-maps/api`, `socket.io-client`, Axios
- **Backend:** Node.js, Express 5, `express-validator`, `cookie-parser`, `cors`, `dotenv`, `socket.io`, `axios`
- **Database:** MongoDB with Mongoose 9 (`User`, `Captain`, `Ride`, `BlacklistToken` models)
- **Auth:** JSON Web Tokens (`jsonwebtoken`) via `Authorization: Bearer <token>` or HTTP cookies, `bcrypt` password hashing, and token blacklisting
- **Maps & Geolocation:** Google Maps Geocoding API, Routes API (`v2:computeRoutes`), Places API (New), and browser Geolocation API

---

## Architecture Overview

```text
[React Client (User / Captain)]
   │  ├── REST (Axios + JWT Bearer/Cookie) ──▶ [Express 5 API (/users, /captains, /maps, /rides)]
   │  │                                              │
   │  │                                              ├──▶ [Google Maps APIs] (Geocode, Routes, Places)
   │  │                                              └──▶ [MongoDB / Mongoose] (Users, Captains, Rides, Blacklist)
   │  │
   └──┴── WebSocket (Socket.IO) ─────────────▶ [server/socket.js]
                                                  ├── "join" (stores socketId on User/Captain)
                                                  ├── "update-location-captain" (updates { ltd, lng })
                                                  └── sendMessageToSocketId (new-ride, ride-confirmed, ride-started, ride-ended)
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd veyro
```

### 2. Install dependencies

```bash
cd server && npm install
cd ../frontend && npm install
```

### 3. Environment variables

Create `server/.env` and `frontend/.env` based on the variables referenced in the codebase:

#### `server/.env.example`

```env
PORT=8080
MONGO_URI=Your_MOngoDB_URI
JWT_SECRET=your_jwt_secret
GOOGLE_MAPS_API=your_google_maps_api_key
```

#### `frontend/.env.example`

```env
VITE_BASE_URL=http://localhost:8080
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 4. Run locally

```bash
# Terminal 1 — Backend
cd server
node server.js   # or: nodemon server.js

# Terminal 2 — Frontend
cd frontend
npm run dev
```

---

## API Documentation

### User Routes (`/users`)

| Method | Endpoint          | Description                               | Auth Required    |
| :----- | :---------------- | :---------------------------------------- | :--------------- |
| `POST` | `/users/register` | Register a new user and return JWT + user | No               |
| `POST` | `/users/login`    | Authenticate user and return JWT + user   | No               |
| `GET`  | `/users/profile`  | Get authenticated user profile            | Yes (`authUser`) |
| `GET`  | `/users/logout`   | Clear cookie and blacklist JWT            | Yes (`authUser`) |

### Captain Routes (`/captains`)

| Method | Endpoint             | Description                                   | Auth Required       |
| :----- | :------------------- | :-------------------------------------------- | :------------------ |
| `POST` | `/captains/register` | Register a new captain with vehicle details   | No                  |
| `POST` | `/captains/login`    | Authenticate captain and return JWT + captain | No                  |
| `GET`  | `/captains/profile`  | Get authenticated captain profile & stats     | Yes (`authCaptain`) |
| `GET`  | `/captains/logout`   | Clear cookie and blacklist JWT                | Yes (`authCaptain`) |

### Maps Routes (`/maps`)

| Method | Endpoint                  | Description                                               | Auth Required    |
| :----- | :------------------------ | :-------------------------------------------------------- | :--------------- |
| `GET`  | `/maps/get-coordinates`   | Geocode `address` query to `{ ltd, lng }`                 | Yes (`authUser`) |
| `GET`  | `/maps/get-distance-time` | Get driving distance & duration (`origin`, `destination`) | Yes (`authUser`) |
| `GET`  | `/maps/get-suggestions`   | Autocomplete suggestions for `input` query                | Yes (`authUser`) |

### Ride Routes (`/rides`)

| Method | Endpoint            | Description                                            | Auth Required       |
| :----- | :------------------ | :----------------------------------------------------- | :------------------ |
| `POST` | `/rides/create`     | Create ride, compute fare/OTP, notify nearby captains  | Yes (`authUser`)    |
| `GET`  | `/rides/get-fare`   | Calculate `auto`, `car`, and `bike` fares              | Yes (`authUser`)    |
| `POST` | `/rides/confirm`    | Captain accepts ride; emits `ride-confirmed` to user   | Yes (`authCaptain`) |
| `GET`  | `/rides/start-ride` | Verify 4-digit OTP; emits `ride-started` to user       | Yes (`authCaptain`) |
| `POST` | `/rides/end-ride`   | Complete ride, update captain stats, emit `ride-ended` | Yes (`authCaptain`) |

---

## Folder Structure

```text
veyro/
├── frontend/
│   ├── src/
│   │   ├── components/     # LocationSearchPanel, VehiclePanel, ConfirmRide, LookingForDriver, WaittingForDriver, RidePopUp, ConfirmRidePopUp, FinishRide, CaptainDetails, LiveTracking
│   │   ├── context/        # UserContext, CaptainContext, SocketContext
│   │   ├── pages/          # Start, Home, Riding, UserLogin, UserSignUp, CaptainHome, CaptainRiding, CaptainLogin, CaptainSignUp, ProtectWrappers
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── server/
    ├── controllers/        # user, captain, map, ride controllers
    ├── db/                 # MongoDB connection (db.js)
    ├── middlewares/        # authUser, authCaptain (auth.middleware.js)
    ├── models/             # user, captain, ride, blacklistToken schemas
    ├── routes/             # user, captain, maps, ride routes
    ├── services/           # user, captain, maps, ride business logic
    ├── app.js
    ├── server.js
    └── socket.js           # Socket.IO initialization & targeted messaging
```

---

## Known Limitations & Challenges Solved

1. **Legacy Google Maps API Migration:** Google deprecated the legacy Distance Matrix and Places Autocomplete JSON endpoints (`LegacyApiNotActivatedMapError`). The backend was migrated to **Google Routes API (`v2:computeRoutes`)** and **Places API (New)** while preserving the `{ distance, duration }` response shape expected by the fare calculator.
2. **Geospatial Captain Matching:** `getCaptainInTheRadius` queries MongoDB using `$geoWithin` + `$centerSphere` aligned to `{ ltd, lng }` on `captainModel.location`, ensuring only active captains within radius receive `new-ride` socket events.
3. **Token Blacklisting on Logout:** Stateless JWTs cannot be invalidated on their own; `logout` endpoints persist logged-out tokens in `BlacklistToken`, and `authUser` / `authCaptain` reject any blacklisted token.

---

## Roadmap / Future Improvements

- Add a payment gateway integration (e.g., Razorpay/Stripe) for the **Make a Payment** flow on `/riding`.
- Store `location` as a GeoJSON `2dsphere` index on `Captain` for native MongoDB geospatial indexing at scale.
- Add automated unit/integration tests (`server/package.json` currently has a placeholder `test` script).
- Add route polylines and live captain-to-user marker updates on `LiveTracking`.

---

## License & Contact

- **License:** ISC
- **GitHub:** `[ADD GITHUB LINK]`
- **LinkedIn:** `[ADD LINKEDIN LINK]`
- **Email:** `[ADD EMAIL]`
