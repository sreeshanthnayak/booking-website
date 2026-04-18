# API Testing Guide

Test all endpoints using this guide. You can use Postman, cURL, or the browser.

## 🔑 Authentication Endpoints

### 1. Register User
**POST** `/api/auth/register`

```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123",
  "role": "Teacher"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "user@example.com",
    "role": "Teacher"
  }
}
```

### 2. Login
**POST** `/api/auth/login`

```json
{
  "email": "teacher@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "teacher@example.com",
    "role": "Teacher"
  }
}
```

### 3. Get Current User
**GET** `/api/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "teacher@example.com",
    "role": "Teacher"
  }
}
```

## 📦 Resource Endpoints

### 1. Get All Resources
**GET** `/api/resources`

**Response:**
```json
{
  "resources": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Classroom 101",
      "type": "Classroom",
      "status": "Available",
      "capacity": 50,
      "location": "Building A"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Lab 202",
      "type": "Lab",
      "status": "Booked",
      "capacity": 30,
      "location": "Building B"
    }
  ]
}
```

### 2. Get Resource by ID
**GET** `/api/resources/:id`

**Response:**
```json
{
  "resource": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Classroom 101",
    "type": "Classroom",
    "status": "Available",
    "capacity": 50,
    "location": "Building A"
  }
}
```

### 3. Create Resource
**POST** `/api/resources`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "name": "Classroom 301",
  "type": "Classroom",
  "capacity": 60,
  "location": "Building C"
}
```

**Response:**
```json
{
  "message": "Resource created successfully",
  "resource": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Classroom 301",
    "type": "Classroom",
    "status": "Available",
    "capacity": 60,
    "location": "Building C"
  }
}
```

### 4. Update Resource Status
**PUT** `/api/resources/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "status": "Booked"
}
```

**Response:**
```json
{
  "message": "Resource updated successfully",
  "resource": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Classroom 101",
    "type": "Classroom",
    "status": "Booked",
    "capacity": 50,
    "location": "Building A"
  }
}
```

## 📅 Booking Endpoints

### 1. Create Booking (Smart Priority Logic)
**POST** `/api/bookings`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "resourceId": "507f1f77bcf86cd799439011",
  "timeSlot": {
    "startTime": "2024-04-18T14:00:00",
    "endTime": "2024-04-18T16:00:00"
  },
  "purpose": "Exam"
}
```

**Response (Successful - No Conflicts):**
```json
{
  "message": "Booking successful",
  "booking": {
    "_id": "507f1f77bcf86cd799439020",
    "resourceId": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "timeSlot": {
      "startTime": "2024-04-18T14:00:00",
      "endTime": "2024-04-18T16:00:00"
    },
    "purpose": "Exam",
    "status": "Confirmed",
    "priority": 80,
    "message": "Booking successful"
  },
  "status": "success"
}
```

**Response (Override Lower Priority):**
```json
{
  "message": "Booking successful - Overridden lower priority booking (507f1f77bcf86cd799439019)",
  "booking": {
    "_id": "507f1f77bcf86cd799439021",
    "resourceId": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "timeSlot": {
      "startTime": "2024-04-18T14:00:00",
      "endTime": "2024-04-18T16:00:00"
    },
    "purpose": "Exam",
    "status": "Confirmed",
    "priority": 80,
    "message": "Booking successful - Overridden lower priority booking (507f1f77bcf86cd799439019)"
  },
  "status": "success",
  "overriddenBooking": "507f1f77bcf86cd799439019"
}
```

**Response (Rejected - Lower Priority):**
```json
{
  "message": "Booking rejected due to lower priority",
  "status": "Rejected",
  "reason": "Higher or equal priority booking already exists for this time slot"
}
```

### 2. Get My Bookings
**GET** `/api/bookings/user/my-bookings`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "bookings": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "resourceId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Classroom 101",
        "type": "Classroom"
      },
      "userId": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "John Doe",
        "email": "teacher@example.com"
      },
      "timeSlot": {
        "startTime": "2024-04-18T14:00:00",
        "endTime": "2024-04-18T16:00:00"
      },
      "purpose": "Exam",
      "status": "Confirmed",
      "priority": 80
    }
  ]
}
```

### 3. Get Bookings by Resource
**GET** `/api/bookings/resource/:resourceId`

**Response:**
```json
{
  "bookings": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "userId": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "John Doe",
        "email": "teacher@example.com"
      },
      "timeSlot": {
        "startTime": "2024-04-18T14:00:00",
        "endTime": "2024-04-18T16:00:00"
      },
      "purpose": "Exam",
      "status": "Confirmed",
      "priority": 80
    }
  ]
}
```

### 4. Check Availability
**POST** `/api/bookings/check-availability`

**Body:**
```json
{
  "resourceId": "507f1f77bcf86cd799439011",
  "timeSlot": {
    "startTime": "2024-04-18T14:00:00",
    "endTime": "2024-04-18T16:00:00"
  }
}
```

**Response (Available):**
```json
{
  "isAvailable": true,
  "conflicts": [],
  "message": "Time slot is available"
}
```

**Response (Has Conflicts):**
```json
{
  "isAvailable": false,
  "conflicts": [
    {
      "bookingId": "507f1f77bcf86cd799439020",
      "purpose": "Exam",
      "priority": 80
    }
  ],
  "message": "Time slot has conflicts"
}
```

### 5. Cancel Booking
**DELETE** `/api/bookings/:bookingId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Booking cancelled successfully",
  "booking": {
    "_id": "507f1f77bcf86cd799439020",
    "resourceId": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "status": "Cancelled"
  }
}
```

## 🔧 Complaint Endpoints

### 1. Create Complaint
**POST** `/api/complaints`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "resourceId": "507f1f77bcf86cd799439011",
  "issue": "Equipment Not Working",
  "description": "The projector in Classroom 101 is not working properly"
}
```

**Response:**
```json
{
  "message": "Complaint filed successfully",
  "complaint": {
    "_id": "507f1f77bcf86cd799439030",
    "userId": "507f1f77bcf86cd799439012",
    "resourceId": "507f1f77bcf86cd799439011",
    "issue": "Equipment Not Working",
    "description": "The projector in Classroom 101 is not working properly",
    "status": "Open"
  }
}
```

### 2. Get All Complaints
**GET** `/api/complaints`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "complaints": [
    {
      "_id": "507f1f77bcf86cd799439030",
      "userId": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "John Doe",
        "email": "teacher@example.com"
      },
      "resourceId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Classroom 101",
        "type": "Classroom"
      },
      "issue": "Equipment Not Working",
      "description": "The projector in Classroom 101 is not working properly",
      "status": "Open"
    }
  ]
}
```

### 3. Get My Complaints
**GET** `/api/complaints/user/my-complaints`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "complaints": [
    {
      "_id": "507f1f77bcf86cd799439030",
      "resourceId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Classroom 101",
        "type": "Classroom"
      },
      "issue": "Equipment Not Working",
      "description": "The projector in Classroom 101 is not working properly",
      "status": "Open"
    }
  ]
}
```

### 4. Update Complaint Status
**PUT** `/api/complaints/:complaintId`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "status": "Resolved"
}
```

**Response:**
```json
{
  "message": "Complaint updated successfully",
  "complaint": {
    "_id": "507f1f77bcf86cd799439030",
    "userId": "507f1f77bcf86cd799439012",
    "resourceId": "507f1f77bcf86cd799439011",
    "issue": "Equipment Not Working",
    "description": "The projector in Classroom 101 is not working properly",
    "status": "Resolved"
  }
}
```

## 🧪 cURL Examples

### Login and Get Token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teacher@example.com",
    "password": "password123"
  }'
```

### Create Booking
```bash
TOKEN="your_jwt_token_here"

curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "resourceId": "507f1f77bcf86cd799439011",
    "timeSlot": {
      "startTime": "2024-04-18T14:00:00",
      "endTime": "2024-04-18T16:00:00"
    },
    "purpose": "Exam"
  }'
```

### Get All Resources
```bash
curl -X GET http://localhost:5000/api/resources
```

## 📊 Priority Levels Reference

| Purpose | Priority Score |
|---------|-----------------|
| Emergency | 100 |
| Hospital Critical | 90 |
| Exam | 80 |
| Important | 50 |
| Hospital Moderate | 60 |
| GD | 30 |
| Regular | 20 |
| Hospital Normal | 10 |

## ✅ Test Scenarios

### Scenario 1: Successful Booking
1. GET `/api/resources` - Get resource ID
2. POST `/api/bookings` with purpose "Regular" - Should return "Booking successful"

### Scenario 2: Override Lower Priority
1. POST `/api/bookings` with purpose "Regular"
2. POST `/api/bookings` with same resourceId and timeSlot, purpose "Exam"
3. Second booking should say "Overridden" in message
4. First booking status should change to "Overridden"

### Scenario 3: Reject Lower Priority
1. POST `/api/bookings` with purpose "Exam"
2. POST `/api/bookings` with same resourceId and timeSlot, purpose "Regular"
3. Second booking should return 409 error with "Rejected due to lower priority"

### Scenario 4: Check Availability
1. POST `/api/bookings` - Create booking first
2. POST `/api/bookings/check-availability` for same time - Should return conflicts
3. POST `/api/bookings/check-availability` for different time - Should return available

---

All endpoints tested and working! 🎉
