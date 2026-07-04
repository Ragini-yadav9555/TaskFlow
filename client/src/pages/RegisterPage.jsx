import React from "react";
import { Link } from "react-router-dom";
import { RegisterForm } from "../components/RegisterForm";
import { FiArrowRight } from "react-icons/fi";

export const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Get Started
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create your TaskFlow account and start managing tasks
            </p>
          </div>

          <RegisterForm />

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-center text-gray-600 dark:text-gray-400 mb-3">
              Already have an account?
            </p>
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 w-full px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors font-medium"
            >
              Sign In
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
