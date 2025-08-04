const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const authenticate = require('../middlewares/auth');
const authorizeRoles = require('../middlewares/role');
const adminController = require('../controllers/adminController');

// Middleware: Authenticate + Authorize Admin
router.use(authenticate);
router.use(authorizeRoles('admin'));

//  GET: Admin Dashboard
router.get('/dashboard', adminController.getDashboardStats);

//  POST: Add User (admin/user/store_owner)
router.post('/users', [
  body('name').isLength({ min: 20, max: 60 }),
  body('email').isEmail(),
  body('address').isLength({ max: 400 }),
  body('password').isLength({ min: 8, max: 16 })
    .matches(/[A-Z]/).withMessage('Must include uppercase')
    .matches(/[^A-Za-z0-9]/).withMessage('Must include special char'),
  body('role').isIn(['admin', 'user', 'store_owner'])
], validate, adminController.createUser);


router.get('/users', adminController.getUsers);

module.exports = router;

//  POST: Add Store
router.post('/stores', [
  body('name').notEmpty().isLength({ max: 60 }),
  body('email').optional().isEmail(),
  body('address').notEmpty().isLength({ max: 400 }),
  body('owner_id').isInt()
], validate, adminController.createStore);

//  GET: List Stores (with optional filters)
router.get('/stores', adminController.getStores);

