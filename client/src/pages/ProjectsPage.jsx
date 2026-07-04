import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setProjects, setLoading, addProject } from "../redux/slices/projectSlice";
import { projectService } from "../services/projectService";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";
import { ProjectCard } from "../components/ProjectCard";
import { Modal } from "../components/Modal";
import { CardSkeleton } from "../components/LoadingSkeleton";
import { FiPlus, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

export const ProjectsPage = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { projects, loading } = useSelector((state) => state.projects);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newProject, setNewProject] = useState({ title: "", description: "", color: "#3b82f6" });

  // Auto-open modal when navigated here with state { openModal: true }
  useEffect(() => {
    if (location.state?.openModal) {
      setShowCreateModal(true);
      // Clear the state so a back-navigation doesn't re-open it
      window.history.replaceState({}, "");
    }
  }, [location.state]);

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    const filtered = projects.filter(
      (p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()),
    );
    setFilteredProjects(filtered);
  }, [searchTerm, projects]);

  const fetchProjects = async () => {
    dispatch(setLoading(true));
    try {
      const response = await projectService.getAll();
      dispatch(setProjects(response.projects));
    } catch (error) {
      toast.error("Failed to fetch projects");
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleDelete = async (projectId) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await projectService.delete(projectId);
        dispatch(setProjects(projects.filter((p) => p._id !== projectId)));
        toast.success("Project deleted successfully");
      } catch (error) {
        toast.error("Failed to delete project");
      }
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProject.title.trim()) {
      toast.error("Project title is required");
      return;
    }
    setCreating(true);
    try {
      const response = await projectService.create(newProject);
      dispatch(addProject(response.project));
      setShowCreateModal(false);
      setNewProject({ title: "", description: "", color: "#3b82f6" });
      toast.success("Project created successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to create project");
    } finally {
      setCreating(false);
    }
  };

  return (
    <>
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Projects
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {filteredProjects.length} project
                  {filteredProjects.length !== 1 ? "s" : ""}
                </p>
              </div>
              <button onClick={() => setShowCreateModal(true)} className="btn-primary">
                <FiPlus /> New Project
              </button>
            </div>

            {/* Search */}
            <div className="mb-6 relative">
              <FiSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>

            {/* Projects Grid */}
            {loading ? (
              <CardSkeleton count={6} />
            ) : filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project._id}
                    project={project}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  No projects found
                </p>
                <button onClick={() => setShowCreateModal(true)} className="btn-primary">
                  <FiPlus /> Create Your First Project
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>

      {/* Create Project Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setNewProject({ title: "", description: "", color: "#3b82f6" });
        }}
        title="Create New Project"
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Project Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={newProject.title}
              onChange={(e) => setNewProject((p) => ({ ...p, title: e.target.value }))}
              className="input"
              placeholder="Enter project title"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={newProject.description}
              onChange={(e) => setNewProject((p) => ({ ...p, description: e.target.value }))}
              className="input"
              rows="3"
              placeholder="Optional description"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Color
            </label>
            <input
              type="color"
              value={newProject.color}
              onChange={(e) => setNewProject((p) => ({ ...p, color: e.target.value }))}
              className="h-10 w-16 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={creating} className="btn-primary flex-1">
              {creating ? "Creating..." : "Create Project"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowCreateModal(false);
                setNewProject({ title: "", description: "", color: "#3b82f6" });
              }}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};
