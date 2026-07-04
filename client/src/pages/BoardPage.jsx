import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";
import { projectService } from "../services/projectService";
import { FiArrowLeft, FiUsers, FiCalendar, FiUser } from "react-icons/fi";
import toast from "react-hot-toast";

export const BoardPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (projectId) {
      fetchProject();
    }
  }, [projectId]);

  const fetchProject = async () => {
    setLoading(true);
    try {
      const response = await projectService.getById(projectId);
      setProject(response.project);
    } catch (error) {
      toast.error("Failed to load project details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-3xl mx-auto">

            {/* Back button */}
            <button
              onClick={() => navigate("/projects")}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
            >
              <FiArrowLeft size={16} />
              <span className="text-sm font-medium">Back to Projects</span>
            </button>

            {loading ? (
              <div className="card">
                <div className="animate-pulse space-y-4">
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
                </div>
              </div>
            ) : !project ? (
              <div className="card text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">Project not found.</p>
              </div>
            ) : (
              <div className="card">
                {/* Color bar + title */}
                <div
                  className="h-2 rounded-t-lg -mx-6 -mt-6 mb-6"
                  style={{ backgroundColor: project.color || "#3b82f6" }}
                />

                <div className="flex items-start justify-between gap-4 mb-6">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h1>
                  <span className="text-xs px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full font-medium flex-shrink-0">
                    {project.status || "Active"}
                  </span>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {project.description || "No description provided."}
                  </p>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Owner */}
                  <div className="flex items-start gap-3">
                    <FiUser className="text-gray-400 mt-0.5 flex-shrink-0" size={16} />
                    <div>
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                        Owner
                      </p>
                      <p className="text-sm text-gray-900 dark:text-white font-medium">
                        {project.owner?.name || "—"}
                      </p>
                      {project.owner?.email && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {project.owner.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Members */}
                  <div className="flex items-start gap-3">
                    <FiUsers className="text-gray-400 mt-0.5 flex-shrink-0" size={16} />
                    <div>
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                        Members
                      </p>
                      <p className="text-sm text-gray-900 dark:text-white font-medium mb-2">
                        {project.members?.length || 0} member
                        {(project.members?.length || 0) !== 1 ? "s" : ""}
                      </p>
                      {project.members?.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {project.members.map((member) => (
                            <span
                              key={member._id}
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-white"
                              style={{ backgroundColor: project.color || "#3b82f6" }}
                              title={member.name}
                            >
                              {member.name?.charAt(0)?.toUpperCase()}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Created date */}
                  <div className="flex items-start gap-3">
                    <FiCalendar className="text-gray-400 mt-0.5 flex-shrink-0" size={16} />
                    <div>
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                        Created
                      </p>
                      <p className="text-sm text-gray-900 dark:text-white font-medium">
                        {project.createdAt
                          ? new Date(project.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
