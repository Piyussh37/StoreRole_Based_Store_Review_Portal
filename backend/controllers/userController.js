const db = require('../models');
const { Op } = require('sequelize');

const Store = db.Store;
const Rating = db.Rating;

// 1. List/Search Stores
const getStores = async (req, res) => {
  try {
    const { name, address } = req.query;
    const where = {};

    if (name) where.name = { [Op.like]: `%${name}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };

    const stores = await Store.findAll({
      where,
      include: [{
        model: Rating,
        attributes: ['rating', 'user_id']
      }]
    });

    const storeData = stores.map(store => {
      const ratings = store.Ratings;
      const avgRating = ratings.length > 0
        ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(2)
        : 'No ratings';

      const userRating = ratings.find(r => r.user_id === req.user.id)?.rating || null;

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        averageRating: avgRating,
        yourRating: userRating
      };
    });

    res.json(storeData);
  } catch (err) {
    console.error('Get stores error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// 2. Submit Rating
const submitRating = async (req, res) => {
  try {
    const storeId = req.params.storeId;
    const userId = req.user.id;
    const { rating } = req.body;

    // Check if already rated
    const existing = await Rating.findOne({
      where: { store_id: storeId, user_id: userId }
    });

    if (existing) {
      return res.status(400).json({ message: 'Rating already submitted. Use update instead.' });
    }

    await Rating.create({
      store_id: storeId,
      user_id: userId,
      rating
    });

    res.status(201).json({ message: 'Rating submitted successfully' });
  } catch (err) {
    console.error('Submit rating error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// 3. Update Rating
const updateRating = async (req, res) => {
  try {
    const storeId = req.params.storeId;
    const userId = req.user.id;
    const { rating } = req.body;

    const existing = await Rating.findOne({
      where: { store_id: storeId, user_id: userId }
    });

    if (!existing) {
      return res.status(404).json({ message: 'Rating not found. Submit a rating first.' });
    }

    existing.rating = rating;
    await existing.save();

    res.json({ message: 'Rating updated successfully' });
  } catch (err) {
    console.error('Update rating error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getStores,
  submitRating,
  updateRating
};
