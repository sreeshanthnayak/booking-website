const mongoose = require('mongoose');
const User = require('./models/User');
const Resource = require('./models/Resource');
const Booking = require('./models/Booking');

// Sample data
const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Resource.deleteMany({});
    await Booking.deleteMany({});

    // Create sample users
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'teacher@example.com',
        password: 'password123',
        role: 'Teacher',
      },
      {
        name: 'Jane Smith',
        email: 'cr@example.com',
        password: 'password123',
        role: 'CR',
      },
      {
        name: 'Mike Johnson',
        email: 'student@example.com',
        password: 'password123',
        role: 'Student',
      },
    ]);

    // Create sample resources
    const resources = await Resource.create([
      { name: 'Classroom 101', type: 'Classroom', capacity: 50, location: 'Building A', status: 'Available' },
      { name: 'Classroom 102', type: 'Classroom', capacity: 45, location: 'Building A', status: 'Available' },
      { name: 'Classroom 103', type: 'Classroom', capacity: 40, location: 'Building B', status: 'Booked' },
      { name: 'Classroom 104', type: 'Classroom', capacity: 60, location: 'Building B', status: 'Available' },
      { name: 'Classroom 105', type: 'Classroom', capacity: 55, location: 'Building C', status: 'Available' },
      { name: 'Classroom 106', type: 'Classroom', capacity: 35, location: 'Building C', status: 'Available' },
      { name: 'Classroom 107', type: 'Classroom', capacity: 65, location: 'Building F', status: 'Available' },
      { name: 'Classroom 108', type: 'Classroom', capacity: 42, location: 'Building F', status: 'Available' },
      { name: 'Classroom 109', type: 'Classroom', capacity: 38, location: 'Building A', status: 'Available' },
      { name: 'Classroom 110', type: 'Classroom', capacity: 48, location: 'Building B', status: 'Booked' },
      { name: 'Lab 201', type: 'Lab', capacity: 30, location: 'Building D', status: 'Available' },
      { name: 'Lab 202', type: 'Lab', capacity: 28, location: 'Building D', status: 'Available' },
      { name: 'Lab 203', type: 'Lab', capacity: 22, location: 'Building E', status: 'Booked' },
      { name: 'Lab 204', type: 'Lab', capacity: 26, location: 'Building E', status: 'Available' },
      { name: 'Lab 205', type: 'Lab', capacity: 24, location: 'Building D', status: 'Available' },
      { name: 'Lab 206', type: 'Lab', capacity: 32, location: 'Building D', status: 'Available' },
      { name: 'Virtual Classroom 1', type: 'Virtual Classroom', capacity: 100, location: 'Online', status: 'Available' },
      { name: 'Virtual Classroom 2', type: 'Virtual Classroom', capacity: 120, location: 'Online', status: 'Available' },
      { name: 'Virtual Classroom 3', type: 'Virtual Classroom', capacity: 150, location: 'Online', status: 'Available' },
      { name: 'Virtual Classroom 4', type: 'Virtual Classroom', capacity: 90, location: 'Online', status: 'Booked' },
      { name: 'Virtual Classroom 5', type: 'Virtual Classroom', capacity: 110, location: 'Online', status: 'Available' },
      { name: 'Hospital Bed A', type: 'Hospital Bed', capacity: 1, location: 'Hospital Wing', status: 'Available' },
      { name: 'Hospital Bed B', type: 'Hospital Bed', capacity: 1, location: 'Hospital Wing', status: 'Available' },
      { name: 'Hospital Bed C', type: 'Hospital Bed', capacity: 1, location: 'Hospital Wing', status: 'Available' },
      { name: 'Hospital Bed D', type: 'Hospital Bed', capacity: 1, location: 'Hospital Wing', status: 'Available' },
      { name: 'Hospital Bed E', type: 'Hospital Bed', capacity: 1, location: 'Hospital Wing', status: 'Booked' },
      { name: 'Conference Room 1', type: 'Conference Room', capacity: 20, location: 'Building G', status: 'Available' },
      { name: 'Conference Room 2', type: 'Conference Room', capacity: 18, location: 'Building G', status: 'Booked' },
      { name: 'Auditorium', type: 'Auditorium', capacity: 200, location: 'Building A', status: 'Available' },
      { name: 'Sports Hall', type: 'Sports Hall', capacity: 150, location: 'Building H', status: 'Available' },
    ]);

    console.log('✅ Database seeded successfully');
    console.log(`Created ${users.length} users`);
    console.log(`Created ${resources.length} resources`);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

module.exports = seedDatabase;
