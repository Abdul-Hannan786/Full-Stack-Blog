// Node Modules

// Custom Modules
import config from '@/config';

// Types
import type { ConnectOptions } from 'mongoose';
import mongoose from 'mongoose';

// Client Options
const clientOptions: ConnectOptions = {
  dbName: 'Full-Stack-Blog',
  appName: 'Blog API',
  serverApi: {
    version: '1',
    strict: true,
    deprecationErrors: true,
  },
};

export const connectToDatabase = async (): Promise<void> => {
  if (!config.MONGO_URI) {
    throw new Error('MongoDB URI in not defined in the configuration');
  }

  try {
    await mongoose.connect(config.MONGO_URI, clientOptions);
    console.log('Connected to the Database Successfully', {
      uri: config.MONGO_URI,
      options: clientOptions,
    });
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    (console.log('Error connecting to the database'), error);
  }
};
