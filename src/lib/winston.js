import winston from "winston";
import "winston-mongodb";
import cron from "cron";
import fs from "fs/promises";
import path from "path";

const newTransports = {
    db: process.env.dbUri,
    collection: "log",
    format: winston.format.uncolorize()
};

export let logger = winston.createLogger({
    level: process.env.NODE_ENV !== "production" ? "info" : "debug",

    format: winston.format.combine(
        winston.format.colorize({ all: true }),
        winston.format.printf(({ level, message }) => {
            return `${level}: ${message}`;
        })
    ),
    
    transports: [
        new winston.transports.File({
            format: winston.format.uncolorize(),
            filename: "src/log/error.log",
            level: "error"
        }),
        new winston.transports.File({
            format: winston.format.uncolorize(),
            filename: "src/log/combined.log"
        })
    ]
});

if (process.env.NODE_ENV !== "production") {
    logger.add(new winston.transports.Console({
        format: winston.format.simple()
    }));
}

new cron.CronJob("*/3 * * * *", async () => {
    try {
        await fs.truncate(path.join(process.cwd(), "src", "log", "error.log"));
        await fs.truncate(path.join(process.cwd(), "src", "log", "combined.log"));
        logger.warn(`Combined and error logs file are cleared!, time=${new Date(Date.now()).toLocaleString()}`);
    } catch (error) {
        logger.error(`Failed to clear log files: ${error.message}`);
    }
}).start();