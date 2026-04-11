require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    // Use alter:true in development to auto-add new model columns without data loss
    const isDev = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';
    await sequelize.sync({ alter: isDev });
    console.log('Database synced');
    app.listen(PORT, () => {
      console.log(`MB Pure server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Server startup error:', err);
    process.exit(1);
  }
};

startServer();
