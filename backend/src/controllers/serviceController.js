const Service = require('../models/Service');

/**
 * @desc    Get all services
 * @route   GET /api/services
 * @access  Private
 */
const getServices = async (req, res, next) => {
    try {
        const services = await Service.find({ isActive: true })
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });
        res.status(200).json({ success: true, services });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create a service
 * @route   POST /api/services
 * @access  Admin
 */
const createService = async (req, res, next) => {
    try {
        const { name, description } = req.body;
        const service = await Service.create({ name, description, createdBy: req.user._id });
        res.status(201).json({ success: true, service });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update a service
 * @route   PUT /api/services/:id
 * @access  Admin
 */
const updateService = async (req, res, next) => {
    try {
        const { name, description, isActive } = req.body;
        const service = await Service.findByIdAndUpdate(
            req.params.id,
            { name, description, isActive },
            { new: true, runValidators: true }
        );
        if (!service) return res.status(404).json({ message: 'Service not found' });
        res.status(200).json({ success: true, service });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete a service
 * @route   DELETE /api/services/:id
 * @access  Admin
 */
const deleteService = async (req, res, next) => {
    try {
        const service = await Service.findByIdAndUpdate(
            req.params.id,
            { isActive: false },
            { new: true }
        );
        if (!service) return res.status(404).json({ message: 'Service not found' });
        res.status(200).json({ success: true, message: 'Service deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getServices, createService, updateService, deleteService };
