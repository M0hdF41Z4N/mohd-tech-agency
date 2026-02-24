const express = require('express');
const router = express.Router();
const {
    createServiceRequest,
    getServiceRequests,
    reviewServiceRequest,
} = require('../controllers/serviceRequestController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('client'), createServiceRequest);
router.get('/', protect, authorize('admin', 'client'), getServiceRequests);
router.put('/:id/review', protect, authorize('admin'), reviewServiceRequest);

module.exports = router;
