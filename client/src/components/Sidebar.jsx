import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleSidebar, toggleDarkMode } from "../redux/slices/uiSlice";
import {
  FiMenu,
  FiHome,
  FiFolder,
  FiBell,
  FiMoon,
  FiSun,
} from "react-icons/fi";

export const Sidebar = () => {
  const dispatch = useDispatch();
  const { sidebarOpen, darkMode } = useSelector((state) => state.ui);

  const menuItems = [
    { name: "Dashboard", icon: FiHome, path: "/dashboard" },
    { name: "Projects", icon: FiFolder, path: "/projects" },
    { name: "Notifications", icon: FiBell, path: "/notifications" },
  ];

  return (
    <>
      <button
        onClick={() => dispatch(toggleSidebar())}
        className="fixed top-4 left-4 z-40 p-2 rounded-lg bg-white dark:bg-gray-800 shadow-md md:hidden"
      >
        <FiMenu className="text-gray-600 dark:text-gray-400" size={24} />
      </button>

      <aside
        className={`fixed md:sticky top-0 left-0 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-transform duration-300 z-30 md:z-0 ${
          sidebarOpen ? "translate-x-0 w-64" : "-translate-x-full md:w-20"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <h2
            className={`font-bold text-lg mb-8 text-blue-600 ${!sidebarOpen && "md:text-center"}`}
          >
            {sidebarOpen ? "TaskFlow" : "TF"}
          </h2>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`
                  }
                >
                  <Icon size={20} />
                  {sidebarOpen && <span>{item.name}</span>}
                </NavLink>
              );
            })}
          </nav>

          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            {sidebarOpen && <span>{darkMode ? "Light" : "Dark"}</span>}
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}
    </>
  );
};
