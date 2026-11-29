const app = require('./app');
const config = require('./config/env');
const connectDB = require('./config/db');

const startServer = async () => {
  // Connect to MongoDB Atlas
  await connectDB();

  const server = app.listen(config.port, () => {
    console.log(`[AgriPro Server] Running in ${config.nodeEnv} mode on port ${config.port}`);
    console.log(`[AgriPro Server] Health check available at http://localhost:${config.port}/api/v1/health`);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (err) => {
    console.error(`[Unhandled Rejection] ${err.name}: ${err.message}`);
    server.close(() => {
      process.exit(1);
    });
  });

  // Handle uncaught exceptions
  process.on('uncaughtException', (err) => {
    console.error(`[Uncaught Exception] ${err.name}: ${err.message}`);
    process.exit(1);
  });
};

startServer();

