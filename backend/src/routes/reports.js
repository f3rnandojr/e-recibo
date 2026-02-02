const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { authenticate } = require('../middleware/auth');

router.get('/general', authenticate, reportController.getGeneralReport);
router.get('/monthly', authenticate, reportController.getMonthlyReport);
router.get('/period', authenticate, reportController.getReportByPeriod);

module.exports = router;
