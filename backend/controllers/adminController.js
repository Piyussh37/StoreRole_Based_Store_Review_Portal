const bcrypt = require('bcrypt');
const db = require('../models');
const { Op } = require('sequelize');

const User = db.User;
const Store = db.Store;
const Rating = db.Rating;

// 1. Dashboard Summary
const getDashboardStats = async (req, res) => {
  try {
    const usersCount = await User.count();
    const storesCount = await Store.count();
    const ratingsCount = await Rating.count();

    res.json({ usersCount, storesCount, ratingsCount });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};

// 2. Add a User
const createUser = async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body;

    // Check if email exists
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      address,
      password: hashedPassword,
      role
    });

    res.status(201).json({ message: 'User created successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};

// 3. Get User List with Filters
const getUsers = async (req, res) => {
  try {
    const { name, email, address, role } = req.query;
    const where = {};

    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };
    if (role) where.role = role;

    const users = await User.findAll({
      where,
      attributes: ['id', 'name', 'email', 'address', 'role']
    });

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};


// Add a new Store
const createStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    // Check if the owner exists and is a store_owner
    const owner = await User.findOne({ where: { id: owner_id, role: 'store_owner' } });
    if (!owner) {
      return res.status(400).json({ message: 'Store owner not found or invalid role' });
    }

    const existing = await Store.findOne({ where: { name, address } });
    if (existing) {
      return res.status(400).json({ message: 'Store already exists with same name and address' });
    }

    const store = await Store.create({
      name,
      email,
      address,
      owner_id
    });

    res.status(201).json({ message: 'Store added successfully', store });

  } catch (error) {
    console.error('Create store error:', error);
    res.status(500).json({ message: 'Server error', error });
  }
};

// List stores with filters
const getStores = async (req, res) => {
  try {
    const { name, email, address } = req.query;
    const where = {};

    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };

    const stores = await Store.findAll({
      where,
      include: [
        {
          model: User,
          attributes: ['name', 'email'],
        },
        {
          model: Rating,
          attributes: ['rating']
        }
      ]
    });

    // Calculate average rating per store
    const storeData = stores.map(store => {
      const ratings = store.Ratings;
      const avgRating = ratings.length > 0
        ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(2)
        : 'No ratings';

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        owner: store.User?.name || 'N/A',
        ownerEmail: store.User?.email || 'N/A',
        averageRating: avgRating
      };
    });

    res.json(storeData);

  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ message: 'Server error', error });
  }
};

module.exports = {
  getDashboardStats,
  createUser,
  getUsers,
  createStore,
  getStores
};
