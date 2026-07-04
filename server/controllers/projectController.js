import Project from "../models/Project.js";
import Board from "../models/Board.js";
import Task from "../models/Task.js";
import Notification from "../models/Notification.js";

/**
 * Get all projects for a user
 * @route GET /api/projects
 */
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      members: req.userId,
      status: "active",
    })
      .populate("owner", "name email avatar")
      .populate("members", "name email avatar")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get projects error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching projects",
      error: error.message,
    });
  }
};

/**
 * Get single project by ID
 * @route GET /api/projects/:id
 */
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner", "name email avatar")
      .populate("members", "name email avatar");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // Check if user is member
    if (!project.members.some((m) => m._id.toString() === req.userId)) {
      return res.status(403).json({
        success: false,
        message: "You do not have access to this project",
      });
    }

    return res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    console.error("Get project error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching project",
      error: error.message,
    });
  }
};

/**
 * Create new project
 * @route POST /api/projects
 */
export const createProject = async (req, res) => {
  try {
    const { title, description, color } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Please provide project title",
      });
    }

    const project = await Project.create({
      title,
      description,
      color,
      owner: req.userId,
      members: [req.userId],
    });

    // Create default boards
    const defaultBoards = ["To Do", "In Progress", "Testing", "Completed"];
    for (let i = 0; i < defaultBoards.length; i++) {
      await Board.create({
        project: project._id,
        title: defaultBoards[i],
        order: i,
      });
    }

    const populatedProject = await Project.findById(project._id)
      .populate("owner", "name email avatar")
      .populate("members", "name email avatar");

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project: populatedProject,
    });
  } catch (error) {
    console.error("Create project error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating project",
      error: error.message,
    });
  }
};

/**
 * Update project
 * @route PUT /api/projects/:id
 */
export const updateProject = async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Only project owner can update",
      });
    }

    project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("owner", "name email avatar")
      .populate("members", "name email avatar");

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project,
    });
  } catch (error) {
    console.error("Update project error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating project",
      error: error.message,
    });
  }
};

/**
 * Delete project
 * @route DELETE /api/projects/:id
 */
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Only project owner can delete",
      });
    }

    await Project.findByIdAndUpdate(req.params.id, { status: "deleted" });

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Delete project error:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting project",
      error: error.message,
    });
  }
};

/**
 * Get boards (with tasks) for a project
 * @route GET /api/projects/:id/boards
 */
export const getProjectBoards = async (req, res) => {
  try {
    const boards = await Board.find({
      project: req.params.id,
      status: "active",
    }).sort({ order: 1 });

    // Fetch tasks for each board in parallel
    const boardsWithTasks = await Promise.all(
      boards.map(async (board) => {
        const tasks = await Task.find({
          board: board._id,
          status: "active",
        })
          .populate("assignedTo", "name email avatar")
          .sort({ order: 1 });
        return { ...board.toObject(), tasks };
      }),
    );

    return res.status(200).json({
      success: true,
      boards: boardsWithTasks,
    });
  } catch (error) {
    console.error("Get project boards error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching project boards",
      error: error.message,
    });
  }
};

/**
 * Get dashboard stats for the current user
 * @route GET /api/projects/stats
 */
export const getDashboardStats = async (req, res) => {
  try {
    // Get all active projects the user belongs to
    const projects = await Project.find({
      members: req.userId,
      status: "active",
    });

    const projectIds = projects.map((p) => p._id);

    // Get all boards for those projects
    const boards = await Board.find({
      project: { $in: projectIds },
      status: "active",
    });

    const boardIds = boards.map((b) => b._id);

    // Get task counts
    const totalTasks = await Task.countDocuments({
      board: { $in: boardIds },
      status: "active",
    });

    const completedTasks = await Task.countDocuments({
      board: { $in: boardIds },
      status: "active",
      isCompleted: true,
    });

    return res.status(200).json({
      success: true,
      stats: {
        totalProjects: projects.length,
        totalTasks,
        completedTasks,
        pendingTasks: totalTasks - completedTasks,
      },
    });
  } catch (error) {
    console.error("Get dashboard stats error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching dashboard stats",
      error: error.message,
    });
  }
};

/**
 * Add member to project
 * @route POST /api/projects/:id/members
 */
export const addMember = async (req, res) => {
  try {
    const { memberId } = req.body;

    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Only project owner can add members",
      });
    }

    if (project.members.includes(memberId)) {
      return res.status(400).json({
        success: false,
        message: "User is already a member",
      });
    }

    project.members.push(memberId);
    await project.save();

    // Create notification
    await Notification.create({
      sender: req.userId,
      receiver: memberId,
      type: "project_member_added",
      title: `Added to ${project.title}`,
      message: `You have been added to project: ${project.title}`,
    });

    project = await project
      .populate("owner", "name email avatar")
      .populate("members", "name email avatar");

    return res.status(200).json({
      success: true,
      message: "Member added successfully",
      project,
    });
  } catch (error) {
    console.error("Add member error:", error);
    return res.status(500).json({
      success: false,
      message: "Error adding member",
      error: error.message,
    });
  }
};

/**
 * Remove member from project
 * @route DELETE /api/projects/:id/members/:memberId
 */
export const removeMember = async (req, res) => {
  try {
    const { memberId } = req.params;

    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Only project owner can remove members",
      });
    }

    project.members = project.members.filter((m) => m.toString() !== memberId);
    await project.save();

    project = await project
      .populate("owner", "name email avatar")
      .populate("members", "name email avatar");

    return res.status(200).json({
      success: true,
      message: "Member removed successfully",
      project,
    });
  } catch (error) {
    console.error("Remove member error:", error);
    return res.status(500).json({
      success: false,
      message: "Error removing member",
      error: error.message,
    });
  }
};
