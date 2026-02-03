import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          <Link to="/" className="text-xl font-bold">
            CourseHub
          </Link>

          <div className="flex items-center gap-6">

            <Link to="/courses">Courses</Link>

            {isAuthenticated && (
              <>
                <Link to="/dashboard">Dashboard</Link>

                <Link to="/profile">Profile</Link>

                {isAdmin && <Link to="/admin">Admin</Link>}

                <span className="text-sm">{user?.name}</span>

                <button
                  onClick={handleLogout}
                  className="bg-red-500 px-3 py-1 rounded"
                >
                  Logout
                </button>
              </>
            )}

            {!isAuthenticated && (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup">Signup</Link>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};
