const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:mobileNumber', userController.getUserByMobileNumber);
router.get('/search', userController.search);

module.exports = router;