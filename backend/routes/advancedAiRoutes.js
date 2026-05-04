const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getDemandPrediction, classifyWasteImage, optimizeRoutes } = require('../controllers/advancedAiController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Multer config for image upload
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename(req, file, cb) {
    cb(null, `waste-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter(req, file, cb) {
    const allowed = /jpeg|jpg|png|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) return cb(null, true);
    cb(new Error('Only image files (jpg, png, webp) are allowed'));
  },
});

// Demand prediction - Admin only
router.get('/demand-prediction', protect, getDemandPrediction);

// Waste image classification - Public
router.post('/classify-waste', upload.single('image'), classifyWasteImage);

// Route optimization - Admin only
router.post('/optimize-routes', protect, optimizeRoutes);

module.exports = router;
