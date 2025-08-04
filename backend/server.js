const sequelize = require('./config/db');
const db = require('./models');

db.sequelize.sync({ alter: true })  // use alter: true only in dev
  .then(() => {
    console.log(' Tables synced with DB');
    const app = require('./app');
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.error('DataBase Sync error:', err));
