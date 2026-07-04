/**
 * Get priority color
 */
export const getPriorityColor = (priority) => {
  const colors = {
    low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    medium:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    high: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    urgent: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };
  return colors[priority] || colors.medium;
};

/**
 * Get priority icon
 */
export const getPriorityIcon = (priority) => {
  const icons = {
    low: "🟢",
    medium: "🟡",
    high: "🟠",
    urgent: "🔴",
  };
  return icons[priority] || "🟡";
};

/**
 * Get status badge
 */
export const getStatusBadge = (status) => {
  const badges = {
    "To Do": "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
    "In Progress":
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    Testing:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    Completed:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  };
  return badges[status] || badges["To Do"];
};

/**
 * Truncate text
 */
export const truncateText = (text, length = 50) => {
  return text.length > length ? text.substring(0, length) + "..." : text;
};

/**
 * Generate initials from name
 */
export const getInitials = (name) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Get random color
 */
export const getRandomColor = () => {
  const colors = [
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f43f5e",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#10b981",
    "#06b6d4",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};
