# Project Structure Overview

## 📁 Complete Directory Tree

```
iqoo/
├── backend/
│   ├── models/
│   │   ├── User.js              # User schema with password hashing
│   │   ├── Resource.js          # Resource schema (rooms, labs, etc.)
│   │   ├── Booking.js           # Booking schema with priority
│   │   └── Complaint.js         # Complaint schema
│   ├── controllers/
│   │   ├── authController.js    # Register, login, getCurrentUser
│   │   ├── resourceController.js# CRUD for resources
│   │   ├── bookingController.js # Smart priority allocation logic ⭐
│   │   └── complaintController.js# Complaint management
│   ├── routes/
│   │   ├── authRoutes.js        # /api/auth/*
│   │   ├── resourceRoutes.js    # /api/resources/*
│   │   ├── bookingRoutes.js     # /api/bookings/*
│   │   └── complaintRoutes.js   # /api/complaints/*
│   ├── middleware/
│   │   └── auth.js              # JWT verification, role-based access
│   ├── utils/
│   │   └── priorityLogic.js     # Priority scoring, conflict detection ⭐
│   ├── server.js                # Main Express server, MongoDB connection
│   ├── seed.js                  # Sample data for testing
│   ├── package.json             # Dependencies
│   └── .env                     # Configuration (PORT, MONGODB_URI, JWT_SECRET)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation bar with user info
│   │   │   ├── Navbar.css
│   │   │   ├── ResourceCard.js  # Resource display with status
│   │   │   ├── ResourceCard.css
│   │   │   ├── Modal.js         # Reusable modal dialog
│   │   │   ├── Modal.css
│   │   │   ├── BookingForm.js   # Form for booking resources
│   │   │   ├── BookingForm.css
│   │   │   ├── ComplaintForm.js # Form for complaints
│   │   │   └── ComplaintForm.css
│   │   ├── pages/
│   │   │   ├── Login.js         # Login page with demo credentials
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.js     # Main dashboard with resource list ⭐
│   │   │   └── Dashboard.css
│   │   ├── services/
│   │   │   └── api.js           # Axios API client with interceptors
│   │   ├── styles/
│   │   │   (CSS files for components)
│   │   ├── App.js               # Main app with routing
│   │   ├── App.css
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   ├── public/
│   │   └── index.html           # HTML template
│   └── package.json             # React dependencies
│
├── README.md                     # Complete documentation
├── QUICK_START.md              # 5-minute setup guide ⭐
├── API_TESTING_GUIDE.md        # API endpoints & testing
├── .gitignore                   # Git ignore rules
└── PROJECT_STRUCTURE.md        # This file
```

## 🎯 Key Features by Location

### Backend - Smart Priority Logic ⭐
**File:** `backend/utils/priorityLogic.js`
```
Priority Levels:
- Emergency: 100
- Hospital Critical: 90
- Exam: 80
- Hospital Moderate: 60
- Important: 50
- GD: 30
- Regular: 20
- Hospital Normal: 10

When booking conflicts occur:
1. Compare priority scores
2. Higher priority OVERRIDES lower priority
3. Lower priority gets REJECTED
4. Clear message returned to user
```

### Backend - Booking Controller ⭐
**File:** `backend/controllers/bookingController.js`

Core logic: `createBooking()`
- Check for time slot conflicts
- Compare priority scores
- Override lower priority bookings
- Reject bookings with lower priority
- Update resource status
- Return appropriate message

### Frontend - Dashboard ⭐
**File:** `frontend/src/pages/Dashboard.js`

Features:
- View all resources with status (Green/Red/Yellow)
- Filter by status
- View personal bookings
- Book resources with modal form
- Real-time status updates
- Complaint reporting

### Frontend - API Integration
**File:** `frontend/src/services/api.js`

- Axios instance with JWT token injection
- All API endpoints organized by module
- Error handling
- Request/response interceptors

## 📊 Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed with bcrypt),
  role: String enum [Teacher, Student, CR],
  createdAt: Date
}
```

### Resource
```javascript
{
  name: String,
  type: String enum [Classroom, Lab, Hospital Bed, Virtual Classroom],
  status: String enum [Available, Booked, Pending],
  capacity: Number,
  location: String,
  createdAt: Date
}
```

### Booking
```javascript
{
  resourceId: ObjectId (ref: Resource),
  userId: ObjectId (ref: User),
  timeSlot: {
    startTime: Date,
    endTime: Date
  },
  purpose: String enum [Exam, Important, Regular, GD, Emergency, Hospital Critical, Moderate, Normal],
  status: String enum [Confirmed, Rejected, Overridden],
  priority: Number,
  message: String,
  createdAt: Date
}
```

### Complaint
```javascript
{
  userId: ObjectId (ref: User),
  resourceId: ObjectId (ref: Resource),
  issue: String,
  description: String,
  status: String enum [Open, In Progress, Resolved],
  createdAt: Date
}
```

## 🔗 API Routes Summary

### Auth (Public + Protected)
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login (returns JWT)
- `GET /api/auth/me` - Get current user (requires token)

### Resources (Public Read, Protected Write)
- `GET /api/resources` - Get all resources
- `GET /api/resources/:id` - Get resource by ID
- `POST /api/resources` - Create (requires token)
- `PUT /api/resources/:id` - Update status (requires token)

### Bookings (Protected, with Smart Logic) ⭐
- `POST /api/bookings` - Create booking (smart priority logic)
- `GET /api/bookings/user/my-bookings` - Get user's bookings
- `GET /api/bookings/resource/:id` - Get resource's bookings
- `POST /api/bookings/check-availability` - Check time slot
- `DELETE /api/bookings/:id` - Cancel booking

### Complaints (Protected)
- `POST /api/complaints` - Create complaint
- `GET /api/complaints` - Get all complaints
- `GET /api/complaints/user/my-complaints` - Get user's complaints
- `PUT /api/complaints/:id` - Update complaint status

## 🚀 Tech Stack

### Backend
- **Framework:** Express.js (Node.js)
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (jsonwebtoken)
- **Security:** bcryptjs for password hashing
- **CORS:** Enabled for frontend

### Frontend
- **Framework:** React 18
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Styling:** CSS3 with responsive design
- **State Management:** React hooks (useState, useEffect)

## 📝 File Count & Size

### Backend Files
- Models: 4 files
- Controllers: 4 files
- Routes: 4 files
- Middleware: 1 file
- Utils: 1 file
- Config: 3 files (server.js, seed.js, .env)
- **Total: 17 files**

### Frontend Files
- Components: 6 files (JS + CSS pairs)
- Pages: 2 files (JS + CSS pairs)
- Services: 1 file
- Config: 3 files (App.js, index.js, index.css)
- HTML: 1 file
- **Total: 13 files**

### Documentation
- README.md - Comprehensive guide
- QUICK_START.md - 5-minute setup
- API_TESTING_GUIDE.md - API endpoints
- PROJECT_STRUCTURE.md - This file
- .gitignore - Git configuration
- **Total: 5 files**

## 🎓 Learning Path

1. **Start with:** QUICK_START.md - Get it running
2. **Then read:** README.md - Understand features
3. **Study code:**
   - backend/utils/priorityLogic.js - Smart logic
   - backend/controllers/bookingController.js - API logic
   - frontend/pages/Dashboard.js - UI integration
4. **Test APIs:** Use API_TESTING_GUIDE.md
5. **Modify:** Change priority levels, add features

## 🔒 Security Features

1. **JWT Authentication:**
   - Token stored in localStorage
   - Automatic token injection in headers
   - Token verification on protected routes

2. **Password Security:**
   - Hashed with bcryptjs (10 salt rounds)
   - Never returned in API responses

3. **Role-Based Access:**
   - verifyRole middleware for routes
   - Different permissions per role

4. **CORS Protection:**
   - Enabled for frontend URL
   - Prevents cross-origin attacks

## ⚡ Performance Optimizations

1. **Database Indexes:**
   - Email is unique index in User model
   - ObjectId indexes on foreign keys

2. **API Efficiency:**
   - Selective field population (.populate())
   - Minimal query results

3. **Frontend Optimization:**
   - Single bundle for React
   - CSS modules for component isolation
   - Async API calls

## 🐛 Debugging Tips

### Backend Issues
- Check console for MongoDB errors
- Verify .env variables
- Use `npm run dev` for auto-reload
- Check network tab in browser for API errors

### Frontend Issues
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab to see API calls
- Check Application tab for localStorage token

### Common Errors
1. **ECONNREFUSED** - MongoDB not running
2. **CORS error** - Check backend/server.js CORS config
3. **Token error** - Clear localStorage and re-login
4. **Port in use** - Change PORT in .env or kill process

## 📈 Possible Enhancements

1. **Short term:**
   - Email notifications
   - Recurring bookings
   - Calendar view
   - Analytics dashboard

2. **Medium term:**
   - Admin panel
   - Payment integration
   - Mobile app
   - Real-time notifications (Socket.io)

3. **Long term:**
   - Machine learning for smart scheduling
   - Advanced analytics
   - Integration with calendar systems
   - Video conferencing for virtual classrooms

---

**Project Complete! Ready for Hackathon! 🎉**
