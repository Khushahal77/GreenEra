const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { createReport, getAllReports, updateReportStatus, getMyReports } = require('../controllers/wasteReportController');
const { protect, optionalProtect } = require('../middleware/authMiddleware');

// Multer config for image upload
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename(req, file, cb) {
    cb(null, `report-${Date.now()}${path.extname(file.originalname)}`);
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

// POST - citizen creates a waste report
router.post('/', optionalProtect, upload.single('image'), createReport);

// GET - user fetches their own reports
router.get('/myreports', protect, getMyReports);

// GET - admin fetches all reports
router.get('/', getAllReports);

// PATCH - admin updates report status
router.patch('/:id', updateReportStatus);

module.exports = router;
