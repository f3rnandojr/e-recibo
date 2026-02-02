const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, isAdmin } = require('../middleware/auth');

router.post('/register', authenticate, isAdmin, userController.createUser);
router.post('/login', userController.login);
router.get('/', authenticate, userController.getUsers);
router.put('/:id', authenticate, isAdmin, userController.updateUser);

module.exports = router;
