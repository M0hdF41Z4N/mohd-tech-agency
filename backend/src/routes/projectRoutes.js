const express = require('express');
const router = express.Router();
const {
    getProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
} = require('../controllers/projectController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, getProjects);
router.get('/:id', protect, getProjectById);
router.post('/', protect, authorize('admin'), createProject);
router.put('/:id', protect, authorize('admin', 'employee'), updateProject);
router.delete('/:id', protect, authorize('admin'), deleteProject);

module.exports = router;
