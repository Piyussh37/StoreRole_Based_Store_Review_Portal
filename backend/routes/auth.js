const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const authController = require('../controllers/authController');

// Register Route
router.post('/signup', [
  body('name').isLength({ min: 20, max: 60 }).withMessage('Name must be 20-60 chars long'),
  body('email').isEmail().withMessage('Invalid email'),
  body('address').isLength({ max: 400 }).withMessage('Max 400 characters for address'),
  body('password').isLength({ min: 8, max: 16 })
    .matches(/[A-Z]/).withMessage('Must include uppercase')
    .matches(/[^A-Za-z0-9]/).withMessage('Must include special char'),
], validate, authController.signup);

// Login Route
router.post('/login', [
  body('email').isEmail().withMessage('Invalid email'),
  body('password').notEmpty().withMessage('Password required')
], validate, authController.login);

module.exports = router;

const authenticate = require('../middlewares/auth');

// PATCH: Update Password
router.patch('/update-password', authenticate, [
  body('oldPassword').notEmpty().withMessage('Old password is required'),
  body('newPassword').isLength({ min: 8, max: 16 })
    .matches(/[A-Z]/).withMessage('Must include uppercase')
    .matches(/[^A-Za-z0-9]/).withMessage('Must include special char')
], validate, authController.updatePassword);
