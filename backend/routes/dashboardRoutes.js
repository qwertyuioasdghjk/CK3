const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  createDashboard,
  getDashboards,
  updateDashboard,
  deleteDashboard,
  addDataSource,
  setupAlert,
  shareDashboard
} = require('../controllers/dashboardController');

// @route   POST api/dashboards
// @desc    Create a dashboard (USR-DBD01)
// @access  Private
router.post('/', auth, createDashboard);

// @route   GET api/dashboards
// @desc    Get user dashboards (USR-DBD02)
// @access  Private
router.get('/', auth, getDashboards);

// @route   PUT api/dashboards/:id
// @desc    Update dashboard (USR-DBD02)
// @access  Private
router.put('/:id', auth, updateDashboard);

// @route   DELETE api/dashboards/:id
// @desc    Delete dashboard (USR-DBD02)
// @access  Private
router.delete('/:id', auth, deleteDashboard);

// @route   POST api/dashboards/:id/data-sources
// @desc    Integrate data (USR-DBD03)
// @access  Private
router.post('/:id/data-sources', auth, addDataSource);

// @route   POST api/dashboards/:id/alerts
// @desc    Set up alerts (USR-ALRT01)
// @access  Private
router.post('/:id/alerts', auth, setupAlert);

// @route   POST api/dashboards/:id/share
// @desc    Share dashboard (USR-DBD05)
// @access  Private
router.post('/:id/share', auth, shareDashboard);

module.exports = router;
