const Project = require('../models/Project');
const User = require('../models/User');

/**
 * @desc    Get projects
 *          - Admin: all projects
 *          - Employee: assigned projects
 *          - Client: their projects
 * @route   GET /api/projects
 * @access  Private
 */
const getProjects = async (req, res, next) => {
    try {
        let filter = {};
        if (req.user.role === 'employee') {
            filter = { assignedEmployees: req.user._id };
        } else if (req.user.role === 'client') {
            filter = { client: req.user._id };
        }

        const projects = await Project.find(filter)
            .populate('client', 'name email companyName')
            .populate('assignedEmployees', 'name email designation')
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, projects });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get a single project by ID
 * @route   GET /api/projects/:id
 * @access  Private
 */
const getProjectById = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('client', 'name email companyName phone')
            .populate('assignedEmployees', 'name email designation phone')
            .populate('createdBy', 'name');

        if (!project) return res.status(404).json({ message: 'Project not found' });

        // Access control
        if (
            req.user.role === 'employee' &&
            !project.assignedEmployees.some((e) => e._id.equals(req.user._id))
        ) {
            return res.status(403).json({ message: 'Access denied' });
        }
        if (req.user.role === 'client' && !project.client._id.equals(req.user._id)) {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.status(200).json({ success: true, project });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Admin: Create a project
 * @route   POST /api/projects
 * @access  Admin
 */
const createProject = async (req, res, next) => {
    try {
        const { name, description, client, assignedEmployees } = req.body;
        const project = await Project.create({
            name,
            description,
            client,
            assignedEmployees: assignedEmployees || [],
            createdBy: req.user._id,
        });
        await project.populate(['client', 'assignedEmployees']);
        res.status(201).json({ success: true, project });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Admin: Update project (name, description, client, employees, status)
 *          Employee: Update project status only
 * @route   PUT /api/projects/:id
 * @access  Admin | Employee
 */
const updateProject = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });

        if (req.user.role === 'employee') {
            // Employees can ONLY update status
            if (!project.assignedEmployees.includes(req.user._id)) {
                return res.status(403).json({ message: 'Access denied' });
            }
            project.status = req.body.status || project.status;
        } else {
            // Admin can update all fields
            const { name, description, client, assignedEmployees, status } = req.body;
            if (name) project.name = name;
            if (description) project.description = description;
            if (client) project.client = client;
            if (assignedEmployees !== undefined) project.assignedEmployees = assignedEmployees;
            if (status) project.status = status;
        }

        await project.save();
        await project.populate([
            { path: 'client', select: 'name email companyName' },
            { path: 'assignedEmployees', select: 'name email designation' },
        ]);

        res.status(200).json({ success: true, project });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Admin: Delete a project
 * @route   DELETE /api/projects/:id
 * @access  Admin
 */
const deleteProject = async (req, res, next) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });
        res.status(200).json({ success: true, message: 'Project deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getProjects, getProjectById, createProject, updateProject, deleteProject };
