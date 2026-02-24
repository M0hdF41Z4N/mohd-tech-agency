const ServiceRequest = require('../models/ServiceRequest');
const Project = require('../models/Project');

/**
 * @desc    Client: Create a service request
 * @route   POST /api/service-requests
 * @access  Client
 */
const createServiceRequest = async (req, res, next) => {
    try {
        const { service, description } = req.body;
        const request = await ServiceRequest.create({
            client: req.user._id,
            service,
            description,
        });
        await request.populate(['client', 'service']);
        res.status(201).json({ success: true, request });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get service requests
 *          - Admin: all requests
 *          - Client: their own requests
 * @route   GET /api/service-requests
 * @access  Admin | Client
 */
const getServiceRequests = async (req, res, next) => {
    try {
        const filter = req.user.role === 'client' ? { client: req.user._id } : {};
        const requests = await ServiceRequest.find(filter)
            .populate('client', 'name email companyName')
            .populate('service', 'name description')
            .populate('reviewedBy', 'name')
            .populate('project', 'name status')
            .sort({ createdAt: -1 });
        res.status(200).json({ success: true, requests });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Admin: Approve or reject a service request
 *          On approval, a project is automatically created
 * @route   PUT /api/service-requests/:id/review
 * @access  Admin
 */
const reviewServiceRequest = async (req, res, next) => {
    try {
        const { status, projectName, projectDescription } = req.body;

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Status must be approved or rejected' });
        }

        const request = await ServiceRequest.findById(req.params.id).populate('service');
        if (!request) return res.status(404).json({ message: 'Service request not found' });

        if (request.status !== 'pending') {
            return res.status(400).json({ message: 'Request has already been reviewed' });
        }

        request.status = status;
        request.reviewedBy = req.user._id;
        request.reviewedAt = new Date();

        // Auto-create project on approval
        if (status === 'approved') {
            const project = await Project.create({
                name: projectName || request.service.name,
                description: projectDescription || request.description,
                client: request.client,
                serviceRequest: request._id,
                createdBy: req.user._id,
            });
            request.project = project._id;
        }

        await request.save();
        await request.populate(['client', 'service', 'project', 'reviewedBy']);

        res.status(200).json({ success: true, request });
    } catch (error) {
        next(error);
    }
};

module.exports = { createServiceRequest, getServiceRequests, reviewServiceRequest };
