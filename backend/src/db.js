const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

async function connectDB() {
  let uri = process.env.MONGO_URI;

  // Try environment URI first
  if (uri) {
    try {
      await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('Connected to MongoDB (env)');
      return;
    } catch (err) {
      console.warn('Failed to connect to provided MONGO_URI, falling back to in-memory MongoDB', err.message);
    }
  }

  // Fallback to in-memory mongo for development/testing
  console.log('Starting in-memory MongoDB server...');
  const mongod = await MongoMemoryServer.create();
  uri = mongod.getUri();
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('Connected to in-memory MongoDB');
}

module.exports = connectDB;
