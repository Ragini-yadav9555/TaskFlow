import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProjects, setLoading } from "../redux/slices/projectSlice";
import { projectService } from "../services/projectService";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";
import { FiTrendingUp, FiCheckCircle, FiClock, FiFolder } from "react-icons/fi";
import toast from "react-hot-toast";

export const ReportPage = () => {
  const dispatch = useDispatch();
  const { projects, loading } = useSelector((state) => state.projects);

  useEffect(() => {
    const fetchProjects = async () => {
      dispatch(setLoading(true));
      try {
        const response = await projectService.getAll();
        dispatch(setProjects(response.projects));
      } catch (error) {
        toast.error("Failed to load report data");
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchProjects();
  }, [dispatch]);

  const totalProjects = projects.length;
  const totalMembers = projects.reduce(
    (sum, p) => sum + (p.members?.length || 0),
    0,
  );

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Reports
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Overview of your projects and activity
            </p>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="card">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900">
                    <FiFolder className="text-blue-600 dark:text-blue-300 text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Total Projects
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {loading ? "—" : totalProjects}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900">
                    <FiCheckCircle className="text-green-600 dark:text-green-300 text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Active Projects
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {loading ? "—" : totalProjects}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900">
                    <FiTrendingUp className="text-purple-600 dark:text-purple-300 text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Total Members
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {loading ? "—" : totalMembers}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-900">
                    <FiClock className="text-orange-600 dark:text-orange-300 text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Avg Members
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {loading || totalProjects === 0
                        ? "—"
                        : (totalMembers / totalProjects).toFixed(1)}
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Projects Table */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Project Summary
              </h2>

              {loading ? (
                <p className="text-gray-600 dark:text-gray-400 py-6 text-center">
                  Loading...
                </p>
              ) : projects.length === 0 ? (
                <p className="text-gray-600 dark:text-gray-400 py-6 text-center">
                  No projects found
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-gray-300">
                          Project
                        </th>
                        <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-gray-300">
                          Owner
                        </th>
                        <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-gray-300">
                          Members
                        </th>
                        <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-gray-300">
                          Created
                        </th>
                        <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-gray-300">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((project) => (
                        <tr
                          key={project._id}
                          className="border-b border-gray-100 dark:border-gray-800 last:border-0"
                        >
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-3 h-3 rounded-full flex-shrink-0"
                                style={{ backgroundColor: project.color || "#3b82f6" }}
                              />
                              <span className="font-medium text-gray-900 dark:text-white">
                                {project.title}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-2 text-gray-600 dark:text-gray-400">
                            {project.owner?.name || "—"}
                          </td>
                          <td className="py-3 px-2 text-gray-600 dark:text-gray-400">
                            {project.members?.length || 0}
                          </td>
                          <td className="py-3 px-2 text-gray-600 dark:text-gray-400">
                            {project.createdAt
                              ? new Date(project.createdAt).toLocaleDateString()
                              : "—"}
                          </td>
                          <td className="py-3 px-2">
                            <span className="text-xs px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full">
                              Active
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
