# 🚑 Smart Ambulance Services - Complete Application

A full-stack ambulance booking and tracking application similar to Ola, built with React, Node.js, MongoDB, and Google Maps API.

## 🎯 Features

### Patient Features
- 📱 **Smart Booking System**
  - Auto-detect current location using GPS
  - Select accident type from predefined categories
  - Upload accident photo using camera
  - View nearby available ambulances
  - Real-time booking status updates

### Admin Dashboard
- 📊 **Comprehensive Dashboard**
  - View all bookings in real-time
  - Track ambulance and patient locations on map
  - Calculate shortest route and ETA
  - Update booking status (Requested → Accepted → On Way → Completed)
  - View accident photos and details

### Real-time Features
- 🗺️ **Live Tracking**
  - Real-time ambulance location updates
  - Patient location tracking
  - Route visualization with ETA
  - WebSocket-based notifications

### User Management
- 🔐 **Authentication**
  - User registration with role selection (Patient/Driver/Admin)
  - Secure JWT-based authentication
  - Protected routes

## 🛠️ Technology Stack

### Frontend
- **React.js** - UI Library
- **React Router** - Navigation
- **Axios** - HTTP Client
- **Socket.IO Client** - Real-time communication
- **Google Maps API** - Maps, Directions, Geocoding

### Backend
- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.IO** - Real-time WebSockets
- **JWT** - Authentication
- **Multer** - File Uploads
- **bcryptjs** - Password Hashing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Google Maps API Key** - [Get API Key](https://developers.google.com/maps/documentation/javascript/get-api-key)

## 🚀 Installation & Setup

### Step 1: Clone/Download the Project

The project is already created in `d:\Pr_N`

```
d:\Pr_N
├── backend/     # Node.js backend
└── frontend/    # React frontend
```

### Step 2: Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable the following APIs:
   - Maps JavaScript API
   - Geocoding API
   - Directions API
   - Distance Matrix API
4. Create credentials (API Key)
5. Copy your API key

### Step 3: Setup Backend

```bash
# Navigate to backend folder
cd d:\Pr_N\backend

# Install dependencies
npm install

# Edit .env file and add your configurations
# Replace 'your_google_maps_api_key_here' with actual API key
notepad .env
```

**.env Configuration:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ambulance-app
JWT_SECRET=your_jwt_secret_key_here_change_in_production
GOOGLE_MAPS_API_KEY=your_actual_google_maps_api_key
```

### Step 4: Setup Frontend

```bash
# Navigate to frontend folder
cd d:\Pr_N\frontend

# Dependencies should already be installed
# If not, run: npm install

# Edit .env file and add your API key
notepad .env
```

**.env Configuration:**
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_GOOGLE_MAPS_API_KEY=your_actual_google_maps_api_key
```

### Step 5: Start MongoDB

**Windows:**
```bash
# Open Command Prompt as Administrator
mongod
```

**Or start MongoDB as a Windows Service:**
```bash
net start MongoDB
```

### Step 6: Start the Application

**Terminal 1 - Backend:**
```bash
cd d:\Pr_N\backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd d:\Pr_N\frontend
npm start
```

The application will open automatically at `http://localhost:3000`

## 📱 How to Use

### 1. Register an Account
- Go to `http://localhost:3000`
- Click "Sign up"
- Fill in your details
- Select role: Patient, Driver, or Admin
- Click "Register"

### 2. Book an Ambulance (Patient)
- Login with Patient account
- Click "BOOK AMBULANCE" on home page
- Your location will be auto-detected
- Select accident type
- Optionally upload photo
- Click "Book Ambulance Now"

### 3. Admin Dashboard
- Login with Admin account
- View all bookings in real-time
- Click on a booking to see route on map
- Update booking status:
  - Accept → On Way → Complete
- View ETA and distance

## 📊 Database Schema

### Users Collection
```javascript
{
  name: String,
  email: String (unique),
  phone: String (unique),
  password: String (hashed),
  role: "PATIENT" | "DRIVER" | "ADMIN"
}
```

### Ambulances Collection
```javascript
{
  driverId: ObjectId,
  vehicleNumber: String (unique),
  driverName: String,
  driverPhone: String,
  currentLocation: {
    type: "Point",
    coordinates: [longitude, latitude]
  },
  available: Boolean
}
```

### Bookings Collection
```javascript
{
  patientId: ObjectId,
  patientName: String,
  patientPhone: String,
  ambulanceId: ObjectId,
  pickupLocation: {
    type: "Point",
    coordinates: [longitude, latitude],
    address: String
  },
  accidentType: String,
  accidentPhoto: String,
  status: "REQUESTED" | "ACCEPTED" | "ON_WAY" | "COMPLETED" | "CANCELLED",
  estimatedTime: String,
  distance: String
}
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Bookings
- `POST /api/booking/create` - Create booking (protected)
- `GET /api/booking/all` - Get all bookings (protected)
- `GET /api/booking/user` - Get user bookings (protected)
- `PUT /api/booking/update-status` - Update status (protected)

### Ambulances
- `GET /api/booking/ambulances/nearby?lat=X&lng=Y` - Get nearby ambulances
- `GET /api/booking/ambulances/all` - Get all ambulances
- `PUT /api/booking/ambulance/location` - Update location (protected)

## 🌐 Socket.IO Events

### Client → Server
- `ambulanceLocationUpdate` - Update ambulance location
- `patientLocationUpdate` - Update patient location
- `bookingStatusUpdate` - Update booking status
- `newBooking` - New booking notification

### Server → Client
- Broadcasts all above events to connected clients

## 🧪 Testing the Application

### 1. Create Test Data (Optional)

You can manually create ambulance data in MongoDB:

```javascript
// Use MongoDB Compass or mongo shell
use ambulance-app

// Create a test ambulance
db.ambulances.insertOne({
  driverId: ObjectId("..."), // Use a valid driver user ID
  vehicleNumber: "KA-01-AB-1234",
  driverName: "John Driver",
  driverPhone: "9876543210",
  currentLocation: {
    type: "Point",
    coordinates: [75.7139, 15.3173] // [longitude, latitude]
  },
  available: true
})
```

### 2. Test Flow
1. Register as Patient
2. Book ambulance from home page
3. See booking in patient view
4. Register/Login as Admin
5. View booking in admin dashboard
6. Update status and see route on map

## 🎨 Features Showcase

### Home Page
- Clean, modern design matching provided image
- Karnataka map with ambulance icons
- Call Now and Book Ambulance buttons
- Feature cards (24/7, Tracking, Fast Response)

### Book Ambulance Page
- Split screen design
- Left: Form with photo upload
- Right: Live map with nearby ambulances
- Auto-location detection
- Accident type dropdown

### Admin Dashboard
- Statistics cards (Total, Available, Active, Completed)
- Scrollable bookings list
- Full-screen map with route visualization
- Real-time updates via WebSocket
- Status management buttons

## 🔐 Security

- Passwords hashed with bcryptjs
- JWT token authentication
- Protected API routes
- Input validation
- CORS enabled
- Environment variables for secrets

## 🌟 Future Enhancements

- [ ] Driver mobile app
- [ ] Push notifications
- [ ] Payment integration
- [ ] Voice call feature
- [ ] SOS button
- [ ] Hospital integration
- [ ] Ambulance availability scheduler
- [ ] Ride history
- [ ] Ratings and reviews
- [ ] Multi-language support

## 📝 Important Notes

1. **Google Maps API Key**: Make sure to add your actual API key in both backend and frontend .env files
2. **MongoDB**: Ensure MongoDB is running before starting the backend
3. **Ports**: Backend runs on port 5000, Frontend on port 3000
4. **Location**: Allow browser location access for booking feature
5. **HTTPS**: For production, use HTTPS for geolocation to work on mobile

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Ensure MongoDB is running
mongod --version
net start MongoDB
```

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Google Maps Not Loading
- Check API key in .env files
- Ensure APIs are enabled in Google Cloud Console
- Check browser console for errors

## 📞 Support

For issues or questions:
1. Check the console logs (browser & terminal)
2. Verify all .env configurations
3. Ensure MongoDB is running
4. Check API key is valid

## 📄 License

This project is open source and available for educational purposes.

---

## 🎉 Congratulations!

You now have a fully functional ambulance booking and tracking system! This is a production-ready, scalable application suitable for:
- Final year projects
- Hackathons
- Startup MVPs
- Portfolio showcase
- Internship demonstrations

**Built with ❤️ for Emergency Healthcare**
