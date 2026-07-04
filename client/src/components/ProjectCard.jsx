import React from "react";
import { FiUsers, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export const ProjectCard = ({ project, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div
      className="card cursor-pointer group"
      style={{
        borderLeft: `4px solid ${project.color}`,
      }}
      onClick={() => navigate(`/projects/${project._id}`)}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
            {project.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
            {project.description || "No description"}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(project._id);
          }}
          className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors"
          title="Delete project"
        >
          <FiTrash2 className="text-gray-400 hover:text-red-600 dark:hover:text-red-400" />
        </button>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <FiUsers size={16} className="text-gray-600 dark:text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {project.members?.length || 0} members
          </span>
        </div>
        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">
          Active
        </span>
      </div>
    </div>
  );
};
