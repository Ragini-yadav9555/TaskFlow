import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { logout } from "../redux/slices/authSlice";
import { FiLogOut, FiSettings } from "react-icons/fi";

export const Header = () => {
  const navigate = useNavigate();
  const { user, dispatch } = useAuth();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          TaskFlow
        </h1>

        <div className="flex items-center gap-4">
          {user && (
            <>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {user.name}
              </span>
              <button
                onClick={() => navigate("/profile")}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                <FiSettings className="text-gray-600 dark:text-gray-400" />
              </button>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                <FiLogOut className="text-gray-600 dark:text-gray-400" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
