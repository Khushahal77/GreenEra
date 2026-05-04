const express = require('express');
const router = express.Router();
const { chatWithAssistant, classifyTicketPriority, getRecommendations } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

// Public - anyone can chat
router.post('/chat', chatWithAssistant);

// Private - needs auth
router.post('/classify-priority', protect, classifyTicketPriority);
router.post('/recommendations', protect, getRecommendations);

module.exports = router;
