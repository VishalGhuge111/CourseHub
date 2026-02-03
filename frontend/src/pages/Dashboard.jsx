'use client';

import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { CourseCard } from '../components/CourseCard';

export const Dashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/enrollments/me');
      setEnrollments(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to load enrollments');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateProgress = (enrollment) => {
    if (!enrollment.progress || Object.keys(enrollment.progress).length === 0) {
      return 0;
    }
    const completed = Object.values(enrollment.progress).filter(Boolean).length;
    const total = enrollment.courseId.lessons?.length || 0;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  return (
    <div className="py-12 bg-light min-h-screen">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600 text-lg">
            Continue learning and track your progress
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center min-h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p>Loading your courses...</p>
            </div>
          </div>
        ) : (
          <>
            {enrollments.length === 0 ? (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <p className="text-xl text-gray-600 mb-4">
                  You haven't enrolled in any courses yet
                </p>
                <a
                  href="/courses"
                  className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Explore Courses
                </a>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold mb-6">My Courses</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {enrollments.map((enrollment) => (
                    <div key={enrollment._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                      <CourseCard course={enrollment.courseId} />
                      <div className="p-4 border-t">
                        <p className="text-sm text-gray-600 mb-2">Progress</p>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-secondary h-2 rounded-full transition-all"
                            style={{
                              width: `${calculateProgress(enrollment)}%`,
                            }}
                          ></div>
                        </div>
                        <p className="text-sm font-bold mt-2">
                          {calculateProgress(enrollment)}% Complete
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
