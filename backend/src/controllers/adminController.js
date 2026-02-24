const User = require('../models/User');
const Project = require('../models/Project');
const ServiceRequest = require('../models/ServiceRequest');

/**
 * @desc    Get dashboard stats
 * @route   GET /api/admin/stats
 * @access  Admin
 */
const getDashboardStats = async (req, res, next) => {
    try {
        const [totalEmployees, totalClients, totalProjects, pendingRequests] =
            await Promise.all([
                User.countDocuments({ role: 'employee', isActive: true }),
                User.countDocuments({ role: 'client', isActive: true }),
                Project.countDocuments(),
                ServiceRequest.countDocuments({ status: 'pending' }),
            ]);

        const projectsByStatus = await Project.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } },
        ]);

        res.status(200).json({
            success: true,
            stats: {
                totalEmployees,
                totalClients,
                totalProjects,
                pendingRequests,
                projectsByStatus,
            },
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get all users (optionally filtered by role)
 * @route   GET /api/admin/users
 * @access  Admin
 */
const getAllUsers = async (req, res, next) => {
    try {
        const { role } = req.query;
        const filter = {};
        if (role) filter.role = role;
        const users = await User.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ success: true, users });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create a new user (employee or client)
 * @route   POST /api/admin/users
 * @access  Admin
 */
const createUser = async (req, res, next) => {
    try {
        const { name, email, password, role, phone, companyName, designation } = req.body;

        if (!['employee', 'client'].includes(role)) {
            return res.status(400).json({ message: 'Role must be employee or client' });
        }

        const user = await User.create({
            name,
            email,
            password,
            role,
            phone,
            companyName,
            designation,
        });

        res.status(201).json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update a user
 * @route   PUT /api/admin/users/:id
 * @access  Admin
 */
const updateUser = async (req, res, next) => {
    try {
        const { name, email, phone, companyName, designation, isActive } = req.body;
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { name, email, phone, companyName, designation, isActive },
            { new: true, runValidators: true }
        );
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete (deactivate) a user
 * @route   DELETE /api/admin/users/:id
 * @access  Admin
 */
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { isActive: false },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json({ success: true, message: 'User deactivated successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getDashboardStats, getAllUsers, createUser, updateUser, deleteUser };
