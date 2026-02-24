const express = require('express');
const router = express.Router();
const { sendMessage, getConversation, getInbox, getChatableUsers } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getInbox);
router.get('/users/chatable', getChatableUsers);
router.post('/', sendMessage);
router.get('/:userId', getConversation);

module.exports = router;
