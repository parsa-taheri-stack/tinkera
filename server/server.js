import dotenv from 'dotenv';
import app from './src/app.js';
import environment from './src/config/environment.js';
import logger from './src/utils/logger.js';
import MongoDb from './src/database/MongoDb.js';

dotenv.config({ quiet: !environment.nodeEnv == 'development' ? true : false });

const server = app.listen(environment.port, () => {
    logger.info(
        `Server running at http://${environment.host}:${environment.port}`,
    );
    MongoDb(environment.mongodb_uri);
});

const shutdown = (signal) => {
    logger.info(`${signal} received. Shutting down gracefully...`);
    server.close(() => {
        logger.info('Server closed.');
        process.exit(0);
    });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
