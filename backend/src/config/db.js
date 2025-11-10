const mongoose = require('mongoose');

const buildConnectionUri = () => {
  if (process.env.MONGODB_URI) {
    return process.env.MONGODB_URI;
  }

  const {
    MONGODB_USER,
    MONGODB_PASSWORD,
    MONGODB_HOST,
    MONGODB_DB = 'diligent',
    MONGODB_OPTIONS = 'retryWrites=true&w=majority'
  } = process.env;

  if (!MONGODB_USER || !MONGODB_PASSWORD || !MONGODB_HOST) {
    throw new Error(
      'Missing MongoDB configuration. Provide MONGODB_URI or MONGODB_USER, MONGODB_PASSWORD, and MONGODB_HOST.'
    );
  }

  const encodedUser = encodeURIComponent(MONGODB_USER);
  const encodedPassword = encodeURIComponent(MONGODB_PASSWORD);

  return `mongodb+srv://${encodedUser}:${encodedPassword}@${MONGODB_HOST}/${MONGODB_DB}?${MONGODB_OPTIONS}`;
};

const connectDb = async () => {
  const connectionUri = buildConnectionUri();

  try {
    await mongoose.connect(connectionUri, {
      serverSelectionTimeoutMS: 5000
    });
    if (process.env.NODE_ENV !== 'test') {
      console.log('Connected to MongoDB');
    }
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    throw error;
  }
};

module.exports = connectDb;
