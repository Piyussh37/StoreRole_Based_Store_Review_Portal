const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const authenticate = require('../middlewares/auth');
const authorizeRoles = require('../middlewares/role');
const validate = require('../middlewares/validate');
const userController = require('../controllers/userController');

// Middleware: login + role check
router.use(authenticate);
router.use(authorizeRoles('user'));

// GET: List/Search Stores
router.get('/stores', userController.getStores);

// POST: Submit Rating
router.post('/rate/:storeId', [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be 1 to 5')
], validate, userController.submitRating);

// PUT: Update Rating
router.put('/rate/:storeId', [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be 1 to 5')
], validate, userController.updateRating);

module.exports = router;
