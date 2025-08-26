import dotenv from 'dotenv';
dotenv.config();

export default {
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  database: {
    mongodb: {
      mongoURI:
        process.env.MONGO_URI || 'mongodb://localhost:27017/topboard-backend',
    },
  },
};
