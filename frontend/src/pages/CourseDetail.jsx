'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export const CourseDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetchCourseDetail();
    checkEnrollment();
  }, [slug]);

  const fetchCourseDetail = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/courses/${slug}`);
      setCourse(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to load course');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const checkEnrollment = async () => {
    if (!isAuthenticated) return;

    try {
      const enrollResponse = await api.get('/api/enrollments/me');
      const enrolled = enrollResponse.data.data.some(
        (e) => e.courseId._id === course?._id
      );
      setIsEnrolled(enrolled);
    } catch (err) {
      console.error('Error checking enrollment:', err);
    }
  };

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setEnrolling(true);

    try {
      await api.post('/api/enroll', {
        courseId: course._id,
      });
      setIsEnrolled(true);
      alert('Successfully enrolled in the course!');
    } catch (err) {
      const message = err.response?.data?.message || 'Enrollment failed';
      alert(message);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading course details...</p>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="bg-red-100 text-red-700 p-4 rounded">
          {error || 'Course not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-light">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <img
            src={course.thumbnailUrl || "/placeholder.svg"}
            alt={course.title}
            className="w-full h-96 object-cover"
          />

          <div className="p-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
                <p className="text-gray-600 text-lg">{course.category}</p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-primary">₹{course.price}</p>
              </div>
            </div>

            <p className="text-gray-700 mb-6">{course.description}</p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Course Details</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600">Difficulty Level</p>
                    <p className="text-lg font-semibold capitalize">
                      {course.difficulty}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Number of Lessons</p>
                    <p className="text-lg font-semibold">
                      {course.lessons?.length || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Lessons</h2>
                <ul className="space-y-2">
                  {course.lessons?.map((lesson, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 p-3 bg-light rounded"
                    >
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                        {index + 1}
                      </span>
                      <span>{lesson.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              {isEnrolled ? (
                <button
                  disabled
                  className="w-full bg-green-500 text-white py-3 rounded-lg font-bold cursor-not-allowed"
                >
                  ✓ Already Enrolled
                </button>
              ) : (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-blue-600 transition disabled:opacity-50"
                >
                  {enrolling ? 'Enrolling...' : 'Enroll Now'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
