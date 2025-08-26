import config from './config';
import mongoose from 'mongoose';

async function connectDb() {
  try {
    await mongoose.connect(config.database.mongodb.mongoURI);
    console.log('DB is conncected successfully');
  } catch (err) {
    console.log(`Error occurred while connecting: ${err}`);
  }
}

export default connectDb;
