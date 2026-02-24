const Message = require('../models/Message');
const User = require('../models/User');
const Project = require('../models/Project');

/**
 * @desc    Send a message to another user
 * @route   POST /api/messages
 * @access  Private
 */
const sendMessage = async (req, res, next) => {
    try {
        const { receiver, content } = req.body;

        if (!receiver || !content) {
            return res.status(400).json({ message: 'Receiver and content are required' });
        }

        if (receiver === req.user._id.toString()) {
            return res.status(400).json({ message: 'Cannot send message to yourself' });
        }

        const receiverUser = await User.findById(receiver);
        if (!receiverUser) return res.status(404).json({ message: 'Receiver not found' });

        // Enforce messaging rules
        const { role: senderRole } = req.user;
        const receiverRole = receiverUser.role;
        const allowedPairs = [
            ['admin', 'employee'], ['admin', 'client'],
            ['employee', 'admin'], ['employee', 'client'],
            ['client', 'admin'], ['client', 'employee'],
        ];
        const isAllowed = allowedPairs.some(
            ([a, b]) => senderRole === a && receiverRole === b
        );
        if (!isAllowed) {
            return res.status(403).json({ message: 'Messaging not allowed between these roles' });
        }

        // Enforce project-based messaging for non-admins
        if (senderRole === 'employee' && receiverRole === 'client') {
            const hasProject = await Project.exists({ client: receiver, assignedEmployees: req.user._id });
            if (!hasProject) return res.status(403).json({ message: 'You are not assigned to any projects with this client' });
        }
        if (senderRole === 'client' && receiverRole === 'employee') {
            const hasProject = await Project.exists({ client: req.user._id, assignedEmployees: receiver });
            if (!hasProject) return res.status(403).json({ message: 'This employee is not assigned to your projects' });
        }

        const message = await Message.create({
            sender: req.user._id,
            receiver,
            content,
        });
        await message.populate([
            { path: 'sender', select: 'name role avatar' },
            { path: 'receiver', select: 'name role avatar' },
        ]);

        res.status(201).json({ success: true, message });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get conversation with a specific user
 * @route   GET /api/messages/:userId
 * @access  Private
 */
const getConversation = async (req, res, next) => {
    try {
        const otherId = req.params.userId;
        const messages = await Message.find({
            $or: [
                { sender: req.user._id, receiver: otherId },
                { sender: otherId, receiver: req.user._id },
            ],
        })
            .populate('sender', 'name role avatar')
            .populate('receiver', 'name role avatar')
            .sort({ createdAt: 1 });

        // Mark messages as read
        await Message.updateMany(
            { sender: otherId, receiver: req.user._id, isRead: false },
            { isRead: true }
        );

        res.status(200).json({ success: true, messages });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get all conversations (inbox) for logged-in user
 * @route   GET /api/messages
 * @access  Private
 */
const getInbox = async (req, res, next) => {
    try {
        // Get distinct conversation partners
        const sent = await Message.find({ sender: req.user._id }).distinct('receiver');
        const received = await Message.find({ receiver: req.user._id }).distinct('sender');
        const partnerIds = [...new Set([...sent, ...received].map(String))];

        // Get last message and unread count per partner
        const conversations = await Promise.all(
            partnerIds.map(async (partnerId) => {
                const partner = await User.findById(partnerId).select('name role avatar companyName designation');
                const lastMessage = await Message.findOne({
                    $or: [
                        { sender: req.user._id, receiver: partnerId },
                        { sender: partnerId, receiver: req.user._id },
                    ],
                }).sort({ createdAt: -1 });
                const unreadCount = await Message.countDocuments({
                    sender: partnerId,
                    receiver: req.user._id,
                    isRead: false,
                });
                return { partner, lastMessage, unreadCount };
            })
        );

        res.status(200).json({ success: true, conversations });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get users available to start a new chat with
 * @route   GET /api/messages/users/chatable
 * @access  Private
 */
const getChatableUsers = async (req, res, next) => {
    try {
        const { role, _id } = req.user;
        let users = [];

        if (role === 'admin') {
            // Admin can chat with all active employees and clients
            users = await User.find({
                _id: { $ne: _id },
                role: { $in: ['employee', 'client'] },
                isActive: true
            }).select('name role avatar companyName designation');
        } else if (role === 'employee') {
            // Employee can chat with all active admins
            const admins = await User.find({
                role: 'admin',
                isActive: true
            }).select('name role avatar');

            // Employee can only chat with clients of projects they are assigned to
            const projects = await Project.find({ assignedEmployees: _id }).select('client');
            const clientIds = projects.map(p => p.client);

            const clients = await User.find({
                _id: { $in: clientIds },
                isActive: true
            }).select('name role avatar companyName');

            users = [...admins, ...clients];
            // Remove duplicates (if any, though admins and clients are distinct roles)
            users = Array.from(new Map(users.map(u => [u._id.toString(), u])).values());
        } else if (role === 'client') {
            // Client can chat with all active admins
            const admins = await User.find({
                role: 'admin',
                isActive: true
            }).select('name role avatar');

            // Client can chat with employees assigned to their projects
            const projects = await Project.find({ client: _id }).select('assignedEmployees');
            const employeeIds = projects.reduce((acc, p) => [...acc, ...p.assignedEmployees], []);

            const employees = await User.find({
                _id: { $in: employeeIds },
                isActive: true
            }).select('name role avatar designation');

            users = [...admins, ...employees];

            // Remove duplicates
            users = Array.from(new Map(users.map(u => [u._id.toString(), u])).values());
        }

        res.status(200).json({ success: true, users });
    } catch (error) {
        next(error);
    }
};

module.exports = { sendMessage, getConversation, getInbox, getChatableUsers };
