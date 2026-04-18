# Smart Resource Allocation & Booking System - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js (v14 or higher)
- MongoDB running locally on port 27017
- npm or yarn

### Option 1: Automatic Setup (Recommended)

Run these commands in sequence:

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend (after backend starts)
cd frontend
npm install
npm start
```

### Option 2: Manual Setup with Details

#### Step 1: Start MongoDB
```bash
# Make sure MongoDB is running
# Default connection: mongodb://localhost:27017/smart-booking
```

#### Step 2: Start Backend Server
```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

# Expected output:
# ✅ MongoDB connected successfully
# ✅ Database seeded successfully
# Created 3 users
# Created 4 resources
# 🚀 Server is running on port 5000
```

#### Step 3: Start Frontend Development Server
```bash
cd frontend

# Install dependencies
npm install

# Start React dev server
npm start

# This will automatically open http://localhost:3000 in your browser
```

## 🔑 Test Credentials

Use any of these accounts to login:

```
Teacher Account:
  Email: teacher@example.com
  Password: password123

Class Representative Account:
  Email: cr@example.com
  Password: password123

Student Account:
  Email: student@example.com
  Password: password123
```

## ✅ Verification Checklist

After starting both servers, verify:

- [ ] Backend running on `http://localhost:5000/api/health` (should return JSON)
- [ ] Frontend running on `http://localhost:3000` (login page visible)
- [ ] Can login with teacher@example.com / password123
- [ ] Dashboard loads with 4 resources visible
- [ ] Can see Classroom 101, Lab 202, Virtual Classroom 1, Hospital Bed A

## 🎯 Testing the Smart Priority System

### Quick Test (2 minutes)

1. **Login as Teacher**
   - Email: teacher@example.com
   - Password: password123

2. **Book Classroom 101 as "Regular"**
   - Click "Book Now" on Classroom 101
   - Set date/time to tomorrow, 2:00 PM - 4:00 PM
   - Purpose: Regular
   - Click "Book Resource"
   - ✅ Success message should appear

3. **Try to Book Same Room as "Exam" (Higher Priority)**
   - Click "Book Now" on Classroom 101 again
   - Same time slot: tomorrow 2:00 PM - 4:00 PM
   - Purpose: Exam
   - Click "Book Resource"
   - ✅ Message should say "Overridden due to higher priority"

4. **Check Your Bookings**
   - Look at "My Bookings" section
   - Should show 1 Exam booking with "Confirmed" status
   - First Regular booking should show "Overridden" status

## 📊 What You'll See

### Dashboard Layout
```
┌─────────────────────────────────────────┐
│  Welcome, John Doe! 👋                  │
│  Role: Teacher                          │
├─────────────────────────────────────────┤
│  📅 MY BOOKINGS                         │
│  - Classroom 101 | Exam | Confirmed    │
├─────────────────────────────────────────┤
│  🏢 AVAILABLE RESOURCES                 │
│  ┌──────────────────────────────────┐  │
│  │ ✅ Classroom 101 (Available)     │  │
│  │ Type: Classroom                  │  │
│  │ Capacity: 50                     │  │
│  │ [Book Now] [Report Issue]       │  │
│  └──────────────────────────────────┘  │
│  ┌──────────────────────────────────┐  │
│  │ 🔴 Lab 202 (Booked)              │  │
│  │ Type: Lab                        │  │
│  │ Capacity: 30                     │  │
│  │ [Book Now] [Report Issue]       │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: MongoDB connection error: Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB service
- Windows: Search "MongoDB" in Services, start the service
- Mac: `brew services start mongodb-community`
- Linux: `sudo systemctl start mongod`

### Port Already in Use (Backend)
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Kill process on port 5000 or change PORT in .env

### Port Already in Use (Frontend)
```
Port 3000 is already in use
```
**Solution:** Press 'Y' when prompted, or use `PORT=3001 npm start`

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Make sure backend is running on port 5000 and frontend on port 3000

### "Cannot find module" Error
**Solution:** Run `npm install` in the respective folder (backend or frontend)

## 📱 Browser DevTools

Check the browser console (F12) for errors:
- Network tab: See API requests to http://localhost:5000/api/*
- Console tab: JavaScript errors
- Application tab: Check localStorage for JWT token

## 🔗 Important URLs

- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000
- **API Documentation:** Check routes in backend/routes/ folder
- **Health Check:** http://localhost:5000/api/health

## 🎓 Understanding the Flow

1. **User logs in** → JWT token stored in localStorage
2. **Frontend requests resources** → API call with token in header
3. **User tries to book** → Priority logic runs on backend
4. **Conflict detected?** → Smart allocation decides outcome
5. **Result shown to user** → "Booking successful" or "Overridden" message

## 💾 Database Reset

To reset the database with fresh sample data:

1. Stop the backend server (Ctrl+C)
2. Delete MongoDB data or drop the database:
   ```bash
   # In MongoDB shell
   use smart-booking
   db.dropDatabase()
   ```
3. Restart the backend server - it will reseed automatically

## 🚀 Running in Production (Optional)

### Build Frontend
```bash
cd frontend
npm run build
# Creates optimized build in build/ folder
```

### Environment Variables
Change JWT_SECRET in .env:
```
JWT_SECRET=your_very_secure_random_key_generated_here_not_this_text
```

### Run Backend in Production
```bash
NODE_ENV=production npm start
```

## 📞 Need Help?

1. Check the README.md for detailed documentation
2. Review API endpoints in the README
3. Check backend/controllers/ for business logic
4. Check frontend/src/services/api.js for API calls
5. Check console (F12 in browser) for errors

---

**You're all set! Happy booking! 🎉**
