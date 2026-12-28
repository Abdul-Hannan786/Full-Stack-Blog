// Node Modules
import winston from 'winston';

// Custom Modules
import config from '@/config';

const { combine, timestamp, json, errors, align, printf, colorize } =
  winston.format;

// Define the transport array to hold different logging transports
const transports: winston.transport[] = [];

// If the applicarion is not running in production, add a console transport
if (config.NODE_ENV !== 'production') {
  transports.push(
    new winston.transports.Console({
      format: combine(
        timestamp({ format: 'YYYY-MM-DD hh:mm:ss A' }), // Add timestamp to logs
        align(), // Align log messages
        printf(({ timestamp, level, message, ...meta }) => {
          const metaStr = Object.keys(meta).length
          ? `\n${JSON.stringify(meta)}`
          : '';
          
          return `${timestamp} [${level.toUpperCase()}]: ${message}${metaStr}`;
        }),
        colorize({ all: true }), // Add colors to log levels
      ),
    }),
  );
}


// Create alogger instance using Winston
const logger = winston.createLogger({
  level: config.LOG_LEVEL || 'info', // Set the default logging value to 'info'
  format: combine(timestamp(), errors({ stack: true }), json()), // Use JSON format for log messages
  transports,
  silent: config.NODE_ENV === 'test', // Disable logging in the test environment
});

export { logger };
