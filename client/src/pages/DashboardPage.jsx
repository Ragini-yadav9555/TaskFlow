import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";
import { projectService } from "../services/projectService";
import {
  FiBarChart2,
  FiTrendingUp,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";

export const DashboardPage = () => {
  const navigate = useNavigate();
  // Listen to the Redux project store so counts update when projects change
  const { projects } = useSelector((state) => state.projects);
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);

  // Fetch fresh stats on mount and whenever the projects list changes
  useEffect(() => {
    fetchStats();
  }, [projects.length]);

  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const response = await projectService.getStats();
      setStats(response.stats);
    } catch (error) {
      // Fallback: at minimum show real project count from Redux store
      setStats({
        totalProjects: projects.length,
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0,
      });
    } finally {
      setLoadingStats(false);
    }
  };

  const statCards = [
    {
      title: "Total Projects",
      value: stats?.totalProjects ?? "—",
      icon: FiTrendingUp,
      color: "bg-blue-100 dark:bg-blue-900",
      textColor: "text-blue-600 dark:text-blue-300",
    },
    {
      title: "Total Tasks",
      value: stats?.totalTasks ?? "—",
      icon: FiBarChart2,
      color: "bg-purple-100 dark:bg-purple-900",
      textColor: "text-purple-600 dark:text-purple-300",
    },
    {
      title: "Completed",
      value: stats?.completedTasks ?? "—",
      icon: FiCheckCircle,
      color: "bg-green-100 dark:bg-green-900",
      textColor: "text-green-600 dark:text-green-300",
    },
    {
      title: "Pending",
      value: stats?.pendingTasks ?? "—",
      icon: FiClock,
      color: "bg-orange-100 dark:bg-orange-900",
      textColor: "text-orange-600 dark:text-orange-300",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Welcome back! Here's your project overview
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="card">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                          {stat.title}
                        </p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                          {loadingStats ? (
                            <span className="text-gray-400 text-2xl">…</span>
                          ) : (
                            stat.value
                          )}
                        </h3>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.color}`}>
                        <Icon className={`${stat.textColor} text-xl`} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 card">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Recent Activity
                </h2>
                <div className="space-y-4">
                  {projects.length > 0 ? (
                    projects.slice(0, 5).map((project) => (
                      <div
                        key={project._id}
                        className="flex items-center gap-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg px-2 -mx-2 transition"
                        onClick={() => navigate(`/projects/${project._id}`)}
                      >
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: project.color || "#3b82f6" }}
                        >
                          <span className="text-white text-sm font-bold">
                            {project.title?.charAt(0)?.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900 dark:text-white font-medium truncate">
                            {project.title}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {project.members?.length || 0} member
                            {(project.members?.length || 0) !== 1 ? "s" : ""}
                          </p>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                          {project.createdAt
                            ? new Date(project.createdAt).toLocaleDateString()
                            : ""}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                      No projects yet.{" "}
                      <button
                        onClick={() =>
                          navigate("/projects", { state: { openModal: true } })
                        }
                        className="text-blue-600 dark:text-blue-400 underline"
                      >
                        Create one
                      </button>
                    </p>
                  )}
                </div>
              </div>

              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-2">
                  <button
                    onClick={() =>
                      navigate("/projects", { state: { openModal: true } })
                    }
                    className="btn-primary w-full justify-center"
                  >
                    New Project
                  </button>
                  <button
                    onClick={() => navigate("/projects")}
                    className="btn-secondary w-full justify-center"
                  >
                    New Task
                  </button>
                  <button
                    onClick={() => navigate("/reports")}
                    className="btn-secondary w-full justify-center"
                  >
                    View Reports
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
