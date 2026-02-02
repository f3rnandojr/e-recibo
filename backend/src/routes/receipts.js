const express = require('express');
const router = express.Router();
const receiptController = require('../controllers/receiptController');
const { authenticate } = require('../middleware/auth');

router.post('/', authenticate, receiptController.createReceipt);
router.get('/', authenticate, receiptController.getReceipts);
router.get('/:id', authenticate, receiptController.getReceiptById);
router.patch('/:id/cancel', authenticate, receiptController.cancelReceipt);

module.exports = router;
