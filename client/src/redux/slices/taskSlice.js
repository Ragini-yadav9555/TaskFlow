import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
  currentTask: null,
  loading: false,
  error: null,
  filters: {
    status: null,
    priority: null,
    dueDate: null,
    assignedUser: null,
  },
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setTasks: (state, action) => {
      state.tasks = action.payload;
    },
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    updateTask: (state, action) => {
      const index = state.tasks.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t._id !== action.payload);
    },
    setCurrentTask: (state, action) => {
      state.currentTask = action.payload;
    },
    moveTask: (state, action) => {
      const { taskId, boardId, order } = action.payload;
      const task = state.tasks.find((t) => t._id === taskId);
      if (task) {
        task.board = boardId;
        task.order = order;
      }
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setTasks,
  addTask,
  updateTask,
  deleteTask,
  setCurrentTask,
  moveTask,
  setFilters,
  clearError,
} = taskSlice.actions;

export default taskSlice.reducer;
