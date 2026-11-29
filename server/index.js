import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";
import connectDb from "./config/connectDb.js";
import logger from "./config/logger.js";

const PORT = process.env.PORT || 8000;

// Database connection
await connectDb();

// Start server
const server = app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
});

// Graceful shutdown
let shuttingDown = false;

const shutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;

    logger.info("Shutting down server");

    setTimeout(() => process.exit(1), 25000).unref();

    server.close(async () => {
        try {
            await mongoose.disconnect();

            logger.info("Server shut down successfully");
            process.exit(0);
        } catch (error) {
            logger.error("Shutdown failed", {
                errorType: error.name
            });

            process.exit(1);
        }
    });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);