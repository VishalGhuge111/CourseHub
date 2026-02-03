import React from "react";
import { Link } from "react-router-dom";

export const CourseCard = ({ course }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Link to={`/courses/${course.slug}`}>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition h-full">

        <img
          src={course.thumbnailUrl || "/placeholder.svg"}
          alt={course.title}
          className="w-full h-48 object-cover"
        />

        <div className="p-4">

          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-gray-900 flex-1">
              {course.title}
            </h3>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ₹{getDifficultyColor(
                course.difficulty
              )}`}
            >
              {course.difficulty}
            </span>
          </div>

          <p className="text-gray-600 text-sm mb-2">
            {course.category}
          </p>

          <p className="text-gray-700 text-sm mb-4 line-clamp-2">
            {course.description}
          </p>

          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-blue-600">
              ₹{course.price}
            </span>

            <span className="text-sm text-gray-500">
              {course.lessons?.length || 0} lessons
            </span>
          </div>

        </div>
      </div>
    </Link>
  );
};
