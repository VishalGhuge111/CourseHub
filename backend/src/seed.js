import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';
import Course from './models/Course.js';

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Course.deleteMany({});

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      passwordHash: 'admin123',
      role: 'admin',
    });

    console.log('Admin user created:', adminUser.email);

    const lessons1 = [
      {
        title: 'Introduction to JavaScript',
        content: 'Learn the basics of JavaScript programming',
        order: 1,
      },
      {
        title: 'Variables and Data Types',
        content: 'Understand variables and different data types',
        order: 2,
      },
      {
        title: 'Functions and Scope',
        content: 'Master functions and variable scope',
        order: 3,
      },
    ];

    const lessons2 = [
      {
        title: 'What is React',
        content: 'Introduction to React library',
        order: 1,
      },
      {
        title: 'JSX and Components',
        content: 'Learn about JSX and building components',
        order: 2,
      },
      {
        title: 'Hooks and State',
        content: 'Understanding React hooks and state management',
        order: 3,
      },
    ];

    const lessons3 = [
      {
        title: 'What is MongoDB',
        content: 'Introduction to MongoDB NoSQL database',
        order: 1,
      },
      {
        title: 'CRUD Operations',
        content: 'Learn Create, Read, Update, Delete operations',
        order: 2,
      },
      {
        title: 'Aggregation Pipeline',
        content: 'Advanced data aggregation techniques',
        order: 3,
      },
    ];

    const courses = await Course.create([
      {
        title: 'JavaScript Fundamentals',
        slug: 'javascript-fundamentals',
        description:
          'Master the basics of JavaScript with hands-on projects and real-world examples',
        price: 49.99,
        category: 'Programming',
        difficulty: 'beginner',
        thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f70d504d0?w=400',
        lessons: lessons1,
      },
      {
        title: 'React for Beginners',
        slug: 'react-for-beginners',
        description:
          'Learn React from scratch and build interactive web applications',
        price: 79.99,
        category: 'Web Development',
        difficulty: 'intermediate',
        thumbnailUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
        lessons: lessons2,
      },
      {
        title: 'MongoDB Complete Guide',
        slug: 'mongodb-complete-guide',
        description:
          'Comprehensive guide to MongoDB database design and implementation',
        price: 59.99,
        category: 'Database',
        difficulty: 'intermediate',
        thumbnailUrl: 'https://images.unsplash.com/photo-1516534775068-bb57e5f4cbb6?w=400',
        lessons: lessons3,
      },
    ]);

    console.log('Courses created:', courses.length);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
