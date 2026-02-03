'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Landing = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Learn Anything, Anytime</h1>
          <p className="text-xl mb-8">
            Discover thousands of courses and expand your skills
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/courses"
              className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
            >
              Explore Courses
            </Link>
            {!isAuthenticated && (
              <Link
                to="/signup"
                className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary transition"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-light">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Learn With Us</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-primary mb-4">📚</div>
              <h3 className="text-xl font-bold mb-2">Expert Courses</h3>
              <p className="text-gray-600">
                Learn from industry experts with real-world experience
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-primary mb-4">🎓</div>
              <h3 className="text-xl font-bold mb-2">Learn at Your Pace</h3>
              <p className="text-gray-600">
                Study whenever and wherever you want with flexible schedules
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-primary mb-4">✅</div>
              <h3 className="text-xl font-bold mb-2">Track Progress</h3>
              <p className="text-gray-600">
                Monitor your learning journey with detailed progress tracking
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Popular Categories</h2>
          <div className="grid md:grid-cols-4 gap-4 mt-8">
            {['Programming', 'Web Development', 'Database', 'Mobile Development'].map(
              (category) => (
                <div
                  key={category}
                  className="bg-primary text-white p-6 rounded-lg hover:bg-secondary transition cursor-pointer"
                >
                  <p className="font-bold text-lg">{category}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
