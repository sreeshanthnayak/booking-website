# Smart Resource Allocation & Booking System

A full-stack hackathon-ready prototype for managing resource bookings with smart priority-based allocation.

## 🚀 Features

### Authentication
- Login system with three roles: Teacher, Student, Class Representative (CR)
- JWT token-based authentication
- Role-based access control

### Smart Priority Allocation (Core Feature)
- **Priority Levels:**
  - Emergency (100)
  - Exam (80)
  - Hospital Critical (90)
  - Important (50)
  - GD (30)
  - Regular (20)
  - Hospital Moderate (60)
  - Hospital Normal (10)

- **Auto Conflict Resolution:**
  - Higher priority bookings override lower priority ones
  - Clear response messages for booking decisions
  - Automatic booking rejection or override handling

### Booking System
- View available resources in real-time
- Book resources with time slots and priorities
- Prevent double booking with validation
- Cancel bookings

### Resource Management
- Track resource status: Available, Booked, Pending
- Support for multiple resource types: Classrooms, Labs, Hospital Beds, Virtual Classrooms

### Complaint System
- Raise complaints for non-working equipment
- Track complaint status

### Dashboard
- View all resources with status indicators
- Filter resources by status
- View personal bookings
- Book resources directly from dashboard

## 📁 Project Structure

```
backend/
├── models/              # MongoDB models
│   ├── User.js
│   ├── Resource.js
│   ├── Booking.js
│   └── Complaint.js
├── controllers/         # Business logic
│   ├── authController.js
│   ├── resourceController.js
│   ├── bookingController.js
│   └── complaintController.js
├── routes/              # API endpoints
│   ├── authRoutes.js
│   ├── resourceRoutes.js
│   ├── bookingRoutes.js
│   └── complaintRoutes.js
├── middleware/          # Auth & validation
│   └── auth.js
├── utils/               # Helper functions
│   └── priorityLogic.js
├── server.js            # Main server file
├── seed.js              # Database seeding
└── package.json

frontend/
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.js
│   │   ├── ResourceCard.js
│   │   ├── Modal.js
│   │   ├── BookingForm.js
│   │   └── ComplaintForm.js
│   ├── pages/           # Page components
│   │   ├── Login.js
│   │   └── Dashboard.js
│   ├── services/        # API integration
│   │   └── api.js
│   ├── styles/          # CSS files
│   ├── App.js           # Main app component
│   ├── index.js         # Entry point
│   └── index.css        # Global styles
├── public/
│   └── index.html
└── package.json
```

## 🛠️ Setup Instructions

### Backend Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Create .env file** (already included with defaults)
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/smart-booking
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NODE_ENV=development
   ```

3. **Ensure MongoDB is running** on localhost:27017

4. **Start the server:**
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:3000`

## 🔑 Demo Credentials

After starting the backend, use these accounts to test:

| Role | Email | Password |
|------|-------|----------|
| Teacher | teacher@example.com | password123 |
| CR | cr@example.com | password123 |
| Student | student@example.com | password123 |

## 🎯 Demo Flow

1. **Login as Teacher** → Enter email: `teacher@example.com`, password: `password123`
2. **Navigate to Dashboard** → View available resources
3. **Book a Regular room** → Select Classroom 101, choose time slot, set purpose as "Regular"
4. **Try booking same room with higher priority** → Book with "Exam" purpose at the same time
5. **Observe smart allocation**:
   - Exam booking will OVERRIDE the Regular booking
   - You'll see message: "Booking successful - Overridden lower priority booking"
   - Original booking will change to "Overridden" status

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Resources
- `GET /api/resources` - Get all resources
- `GET /api/resources/:id` - Get resource by ID
- `POST /api/resources` - Create resource
- `PUT /api/resources/:id` - Update resource status

### Bookings
- `POST /api/bookings` - Create booking (with priority logic)
- `GET /api/bookings/user/my-bookings` - Get user's bookings
- `GET /api/bookings/resource/:resourceId` - Get bookings for a resource
- `POST /api/bookings/check-availability` - Check time slot availability
- `DELETE /api/bookings/:bookingId` - Cancel booking

### Complaints
- `POST /api/complaints` - Create complaint
- `GET /api/complaints` - Get all complaints
- `GET /api/complaints/user/my-complaints` - Get user's complaints
- `PUT /api/complaints/:complaintId` - Update complaint status

## 🔐 Smart Priority Logic

The system implements automatic priority-based conflict resolution:

```javascript
// Priority Levels
Emergency: 100
Exam: 80
Hospital Critical: 90
Hospital Moderate: 60
Important: 50
GD: 30
Regular: 20
Hospital Normal: 10

// When conflict detected:
1. Compare priority scores
2. If new booking has higher priority → OVERRIDE existing booking
3. If new booking has lower priority → REJECT new booking
4. Return clear messages to user
```

## 🎨 UI Features

- **Clean Dashboard** with real-time resource status
- **Color-coded resources**: Green (Available), Red (Booked), Yellow (Pending)
- **Responsive design** for mobile and desktop
- **Modal dialogs** for booking and complaints
- **Real-time notifications** for booking results
- **Intuitive forms** with validation

## 🧪 Testing Priority System

### Test Case 1: Override Lower Priority
1. Book Classroom 101 from 2:00 PM - 4:00 PM with "Regular" purpose
2. Try to book same room at same time with "Exam" purpose
3. Result: First booking will be overridden, second booking succeeds

### Test Case 2: Reject Lower Priority
1. Book Classroom 101 from 3:00 PM - 5:00 PM with "Exam" purpose
2. Try to book same room at same time with "Regular" purpose
3. Result: Second booking rejected with message "Rejected due to lower priority"

## 📝 Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (Teacher/Student/CR),
  createdAt: Date
}
```

### Resource
```javascript
{
  name: String,
  type: String (Classroom/Lab/Hospital Bed/Virtual Classroom),
  status: String (Available/Booked/Pending),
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
  purpose: String (Exam/Important/Regular/GD/Emergency/Hospital Critical/Moderate/Normal),
  status: String (Confirmed/Rejected/Overridden),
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
  status: String (Open/In Progress/Resolved),
  createdAt: Date
}
```

## 🚀 Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing

**Frontend:**
- React 18
- React Router v6
- Axios for API calls
- CSS3 for styling

## 💡 Key Implementation Details

### Smart Priority Algorithm
- Located in `backend/utils/priorityLogic.js`
- Time slot conflict detection using date comparison
- Priority score-based decision making
- Automatic override/rejection handling

### API Middleware
- JWT authentication on protected routes
- Role-based access control
- Token refresh on each request

### Frontend-Backend Integration
- Axios interceptor for automatic token injection
- Error handling and user feedback
- Real-time UI updates after operations

## 🐛 Known Limitations

- No email notifications (can be added)
- No recurring bookings (can be added)
- No user role management UI (admin panel not included)
- No booking cancellation penalties (can be added)

## 📈 Future Enhancements

1. Add email notifications
2. Implement calendar view
3. Add recurring booking support
4. User role management dashboard
5. Advanced analytics and reporting
6. Payment integration for paid resources
7. Mobile app version
8. Real-time notifications using Socket.io

## 📞 Support

For issues or questions, please refer to the API documentation above or check the browser console for error messages.

---

**Made for Hackathon** ⚡
