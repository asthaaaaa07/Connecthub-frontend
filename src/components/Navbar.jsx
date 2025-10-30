import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { authAPI } from "../api/auth";

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    authAPI.logout();
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1
              className="text-2xl font-bold text-blue-600 cursor-pointer"
              onClick={() => navigate("/feed")}
            >
              ConnectHub
            </h1>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link
              to="/feed"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              My Feed
            </Link>

            <Link
              to="/profile"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Profile
            </Link>

            <span className="text-gray-600 font-semibold">
              Hi, {user?.name?.split(" ")[0] || "User"}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
