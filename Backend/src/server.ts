// Node Modules
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import helmet from 'helmet';

// Custom Modulels
import config from '@/config';
import limiter from '@/lib/express_rate_limit';
import { connectToDatabase, disconnectFromDatabase } from '@/lib/mongoose';
import { logger } from '@/lib/winston';

// Router
import v1Routes from '@/routes/v1';

// Types
import type { CorsOptions } from 'cors';

// Express app initial
const app = express();

// CORS Options
const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (
      config.NODE_ENV === 'development' ||
      !origin ||
      config.WHITELIST_ORIGINS.includes(origin)
    ) {
      callback(null, true);
    } else {
      callback(
        new Error(`CORS Error: ${origin} is not allowed by CORS`),
        false,
      );
      logger.warn(`CORS Error: ${origin} is not allowed by CORS`);
    }
  },
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  compression({
    threshold: 1024, // Only compress response larger than 1KB
  }),
);
app.use(helmet());

// Apply rate limiting middleware to prevent excessive requests and enhance security
app.use(limiter);

(async () => {
  try {
    await connectToDatabase();

    app.use('/api/v1', v1Routes);

    app.listen(config.PORT, () => {
      logger.info(`Server running: http://localhost:${config.PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start the server', error);
    if (config.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
})();

/**
 
 *  Handle Server shutdown gracefully by disconnecting from the database
 
 * - Attempts to disconnect from the database before shutting down the server
 * - logs a success message if the disconnection is successful
 * -If an error occurs during disconnection, it is logged to the console
 * - Exits the process with status code '0 (indicating a successful shutdown)
 
 */
const handleServerShutdown = async () => {
  try {
    await disconnectFromDatabase();
    logger.warn('Server SHUTDOWN');
    process.exit(0);
  } catch (error) {
    logger.error('Error during server shutdown', error);
  }
};

/**
 
 *  Listen for termination signals ('SIGTERM' and 'SIGINT')
 
 * - 'SIGTERM' is typically sent when stopping a process (e.g., 'kill command or container shutdown')
 * - 'SIGINT' is triggered when the user interrupts th eprocess (e.g., pressing 'Ctrl + C')
 * - When Either signal is received 'handleServerShutdown' is executed to ensure proper cleanup
 
 */

process.on('SIGTERM', handleServerShutdown);
process.on('SIGINT', handleServerShutdown);
