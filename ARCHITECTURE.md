# 🏗️ Smart Ambulance Services - Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER DEVICES                              │
│  (Browser - Chrome, Firefox, Safari, Edge, Mobile Browsers)      │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ HTTP/HTTPS + WebSocket
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                   REACT FRONTEND                                  │
│                  (Port 3000)                                      │
├───────────────────────────────────────────────────────────────────┤
│  Pages:                                                           │
│  ├── Home (/)           - Landing page with Karnataka map        │
│  ├── Login (/login)     - User authentication                    │
│  ├── Register (/register) - New user signup                      │
│  ├── Book (/book)       - Ambulance booking with photo           │
│  └── Dashboard (/dashboard) - Admin tracking & management        │
│                                                                   │
│  Services:                                                        │
│  ├── API Service (Axios) - REST API communication               │
│  ├── Auth Context       - User state management                  │
│  └── Socket.IO Client   - Real-time updates                     │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ REST API (JSON) + Socket.IO Events
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                   NODE.JS BACKEND                                 │
│                  (Port 5000)                                      │
├───────────────────────────────────────────────────────────────────┤
│  Server: Express.js + Socket.IO                                  │
│                                                                   │
│  Routes:                                                          │
│  ├── /api/auth/*        - Authentication endpoints              │
│  └── /api/booking/*     - Booking & ambulance endpoints         │
│                                                                   │
│  Controllers:                                                     │
│  ├── authController     - User registration & login              │
│  └── bookingController  - Booking CRUD & geospatial search      │
│                                                                   │
│  Middleware:                                                      │
│  ├── auth               - JWT verification                       │
│  ├── multer             - File upload handling                   │
│  └── cors               - Cross-origin requests                  │
│                                                                   │
│  Socket.IO:                                                       │
│  ├── Real-time location updates                                  │
│  ├── Booking status notifications                                │
│  └── Live tracking broadcasts                                    │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ Mongoose ODM
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                    MONGODB DATABASE                               │
│                  (Port 27017)                                     │
├───────────────────────────────────────────────────────────────────┤
│  Collections:                                                     │
│                                                                   │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐        │
│  │   users     │    │  ambulances │    │  bookings   │        │
│  ├─────────────┤    ├─────────────┤    ├─────────────┤        │
│  │ _id         │◄───┤ driverId    │◄───┤ ambulanceId │        │
│  │ name        │    │ vehicle#    │    │ patientId   │───┐    │
│  │ email       │    │ driverName  │    │ patientName │   │    │
│  │ phone       │    │ location    │    │ location    │   │    │
│  │ password    │    │   (GeoJSON) │    │   (GeoJSON) │   │    │
│  │ role        │    │ available   │    │ accident    │   │    │
│  └─────────────┘    └─────────────┘    │ photo       │   │    │
│                                          │ status      │   │    │
│                                          │ ETA         │   │    │
│                                          └─────────────┘   │    │
│                                                 │           │    │
│  Indexes:                                      ▼           ▼    │
│  - ambulances.location: 2dsphere    (Geospatial Query)         │
│  - bookings.location: 2dsphere      (Nearest Search)           │
└─────────────────────────────────────────────────────────────────┘
                       │
                       │ External API Calls
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                   GOOGLE MAPS APIs                                │
├───────────────────────────────────────────────────────────────────┤
│  ├── Maps JavaScript API  - Display maps                         │
│  ├── Geocoding API        - Address ↔ Coordinates               │
│  ├── Directions API       - Route calculation                    │
│  └── Distance Matrix API  - ETA & distance                       │
└───────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagrams

### 1. User Registration Flow
```
User                React              Backend            MongoDB
 │                   │                   │                  │
 │  Fill Form        │                   │                  │
 ├──────────────────►│                   │                  │
 │                   │  POST /register   │                  │
 │                   ├──────────────────►│                  │
 │                   │                   │  Hash Password   │
 │                   │                   │  Save User       │
 │                   │                   ├─────────────────►│
 │                   │                   │                  │
 │                   │    JWT Token      │◄─────────────────┤
 │                   │◄──────────────────┤                  │
 │  Redirect         │                   │                  │
 │◄──────────────────┤                   │                  │
```

### 2. Ambulance Booking Flow
```
Patient            React              Backend          MongoDB        Google Maps
  │                 │                   │                │                │
  │ Click Book      │                   │                │                │
  ├────────────────►│                   │                │                │
  │                 │  Get Location     │                │                │
  │                 ├───────────────────┼────────────────┼───────────────►│
  │                 │  ◄Coordinates─────┼────────────────┼────────────────┤
  │                 │  Get Address      │                │                │
  │                 ├───────────────────┼────────────────┼───────────────►│
  │                 │  ◄Address─────────┼────────────────┼────────────────┤
  │                 │                   │                │                │
  │ Fill Details    │                   │                │                │
  │ Upload Photo    │                   │                │                │
  ├────────────────►│                   │                │                │
  │                 │  POST /create     │                │                │
  │                 ├──────────────────►│                │                │
  │                 │                   │  Find Nearest  │                │
  │                 │                   ├───────────────►│                │
  │                 │                   │  (Geospatial)  │                │
  │                 │                   │◄───────────────┤                │
  │                 │                   │  Save Booking  │                │
  │                 │                   ├───────────────►│                │
  │                 │                   │                │                │
  │                 │  Booking Created  │                │                │
  │                 │◄──────────────────┤                │                │
  │  Confirmation   │                   │                │                │
  │◄────────────────┤                   │                │                │
  │                 │                   │                │                │
  │                 │  Socket: newBooking                │                │
  │                 │◄──────────────────┤                │                │
```

### 3. Admin Dashboard Tracking Flow
```
Admin              React              Backend          MongoDB        Google Maps
  │                 │                   │                │                │
  │ Open Dashboard  │                   │                │                │
  ├────────────────►│                   │                │                │
  │                 │  GET /all         │                │                │
  │                 ├──────────────────►│                │                │
  │                 │                   ├───────────────►│                │
  │                 │                   │  All Bookings  │                │
  │                 │                   │◄───────────────┤                │
  │                 │  ◄Bookings────────┤                │                │
  │                 │                   │                │                │
  │                 │  Display on Map   │                │                │
  │◄────────────────┤                   │                │                │
  │                 │                   │                │                │
  │ Click Booking   │                   │                │                │
  ├────────────────►│                   │                │                │
  │                 │  Calculate Route  │                │                │
  │                 ├───────────────────┼────────────────┼───────────────►│
  │                 │  ◄Route+ETA───────┼────────────────┼────────────────┤
  │                 │                   │                │                │
  │ View Route      │                   │                │                │
  │◄────────────────┤                   │                │                │
  │                 │                   │                │                │
  │ Update Status   │                   │                │                │
  ├────────────────►│  PUT /update      │                │                │
  │                 ├──────────────────►│                │                │
  │                 │                   ├───────────────►│                │
  │                 │                   │  Update Status │                │
  │                 │                   │◄───────────────┤                │
  │                 │  ◄Success─────────┤                │                │
  │                 │                   │                │                │
  │                 │  Socket: statusUpdate              │                │
  │                 │◄──────────────────┤                │                │
  │                 │  (Broadcast to all)                │                │
```

### 4. Real-Time Location Update Flow
```
Ambulance          Backend            Socket.IO         Admin Dashboard
  │                   │                   │                    │
  │ Location Change   │                   │                    │
  ├──────────────────►│                   │                    │
  │                   │  Emit Event       │                    │
  │                   ├──────────────────►│                    │
  │                   │                   │  Broadcast         │
  │                   │                   ├───────────────────►│
  │                   │                   │                    │
  │                   │                   │  Update Map        │
  │                   │                   │                    │
  │                   │                   │  Recalculate ETA   │
  │                   │                   │                    │
```

---

## Technology Stack Details

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND LAYER                          │
├─────────────────────────────────────────────────────────────┤
│  React 18              - UI Library                          │
│  React Router v6       - Client-side routing                │
│  Axios                 - HTTP Client                         │
│  Socket.IO Client      - Real-time communication            │
│  @react-google-maps/api - Google Maps integration          │
│  Context API           - State management                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      BACKEND LAYER                           │
├─────────────────────────────────────────────────────────────┤
│  Node.js v14+          - Runtime environment                 │
│  Express.js            - Web framework                       │
│  Socket.IO             - WebSocket server                    │
│  Mongoose              - MongoDB ODM                         │
│  JWT                   - Token-based auth                    │
│  bcryptjs              - Password hashing                    │
│  Multer                - File upload                         │
│  CORS                  - Cross-origin requests               │
│  dotenv                - Environment variables               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                          │
├─────────────────────────────────────────────────────────────┤
│  MongoDB v4.4+         - NoSQL Database                      │
│  GeoJSON               - Location data format                │
│  2dsphere Index        - Geospatial queries                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      EXTERNAL APIs                           │
├─────────────────────────────────────────────────────────────┤
│  Google Maps APIs      - Maps, Geocoding, Directions        │
└─────────────────────────────────────────────────────────────┘
```

---

## Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Authentication                                           │
│     ├── JWT Tokens (30-day expiry)                          │
│     ├── Password Hashing (bcryptjs, 10 rounds)              │
│     └── Role-based Access (Patient/Driver/Admin)            │
│                                                               │
│  2. API Security                                             │
│     ├── Protected Routes (JWT middleware)                    │
│     ├── CORS Configuration                                   │
│     ├── Input Validation                                     │
│     └── File Type Restrictions (images only)                │
│                                                               │
│  3. Database Security                                        │
│     ├── Password field excluded from queries                │
│     ├── Indexed fields for performance                       │
│     └── Connection string in .env                            │
│                                                               │
│  4. Frontend Security                                        │
│     ├── Protected Routes (Auth check)                        │
│     ├── Token in localStorage                                │
│     ├── API key in environment variable                      │
│     └── HTTPS for production                                 │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Scalability Considerations

```
Current:  [Client] ←→ [Server] ←→ [MongoDB]

Future Scaling:

┌────────────┐
│   Clients  │
│ (Millions) │
└──────┬─────┘
       │
┌──────▼─────────────────────────────────────────┐
│         Load Balancer (Nginx)                   │
└──────┬─────────────────────────────────────────┘
       │
┌──────▼──────┬──────────┬──────────┬───────────┐
│  Server 1   │ Server 2 │ Server 3 │ Server N  │
└──────┬──────┴──────┬───┴──────┬───┴───────┬───┘
       │             │          │           │
┌──────▼─────────────▼──────────▼───────────▼───┐
│         MongoDB Cluster (Sharded)              │
│  ┌──────────┬──────────┬──────────┐           │
│  │ Shard 1  │ Shard 2  │ Shard N  │           │
│  └──────────┴──────────┴──────────┘           │
└────────────────────────────────────────────────┘

Additional Scaling Options:
- Redis for session caching
- CloudFront CDN for static files
- S3 for photo storage
- Elasticsearch for search
- Message Queue (RabbitMQ) for async tasks
```

---

**Architecture is Production-Ready and Scalable! 🚀**
