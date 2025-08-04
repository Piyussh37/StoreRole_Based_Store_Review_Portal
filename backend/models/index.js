const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = require('./User')(sequelize, DataTypes);
const Store = require('./Store')(sequelize, DataTypes);
const Rating = require('./Rating')(sequelize, DataTypes);

// Relationships
User.hasMany(Rating, { foreignKey: 'user_id' });
Rating.belongsTo(User, { foreignKey: 'user_id' });

Store.hasMany(Rating, { foreignKey: 'store_id' });
Rating.belongsTo(Store, { foreignKey: 'store_id' });

User.hasMany(Store, { foreignKey: 'owner_id' });
Store.belongsTo(User, { foreignKey: 'owner_id' });

const db = {
  sequelize,
  Sequelize,
  User,
  Store,
  Rating
};

module.exports = db;
