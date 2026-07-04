import React from "react";
import { getPriorityColor, getPriorityIcon } from "../utils/helpers";
import { formatDate, isPastDue } from "../utils/dateUtils";
import { FiTrash2, FiEdit2 } from "react-icons/fi";

export const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="card group hover:shadow-lg transition-all">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900 dark:text-white flex-1 text-sm">
          {task.title}
        </h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <FiEdit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-1 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 rounded"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        <span
          className={`text-xs px-2 py-1 rounded font-medium ${getPriorityColor(task.priority)}`}
        >
          {getPriorityIcon(task.priority)} {task.priority}
        </span>
        {task.dueDate && (
          <span
            className={`text-xs px-2 py-1 rounded font-medium ${
              isPastDue(task.dueDate)
                ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
            }`}
          >
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>

      {task.assignedTo && (
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Assigned to:{" "}
            <span className="font-medium text-gray-900 dark:text-white">
              {task.assignedTo.name}
            </span>
          </p>
        </div>
      )}
    </div>
  );
};
