const WasteReport = require('../models/WasteReport');
const path = require('path');

// @desc    Create a waste report (citizen upload)
// @route   POST /api/reports
// @access  Public
const createReport = async (req, res) => {
  try {
    const { citizenName, location, description } = req.body;

    if (!citizenName || !location) {
      return res.status(400).json({ message: 'Citizen name and location are required' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a waste image' });
    }

    const report = await WasteReport.create({
      user: req.user ? req.user._id : undefined,
      citizenName,
      location,
      description: description || '',
      imageUrl: `/uploads/${req.file.filename}`,
    });

    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all waste reports (admin view)
// @route   GET /api/reports
// @access  Public (should be admin-protected in production)
const getAllReports = async (req, res) => {
  try {
    const reports = await WasteReport.find({}).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update report status
// @route   PATCH /api/reports/:id
// @access  Public (should be admin-protected in production)
const updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const report = await WasteReport.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user's waste reports
// @route   GET /api/reports/myreports
// @access  Private
const getMyReports = async (req, res) => {
  try {
    const reports = await WasteReport.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createReport, getAllReports, updateReportStatus, getMyReports };
