import { createLogger, format, transports } from "winston";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logger = createLogger({
  format: format.combine(format.simple()),
  transports: [
    new transports.File({
      maxSize: 512000,
      maxFiles: 5,
      filename: path.join(__dirname, "../utils/log-api.log"),
    }),
    new transports.Console({
      level: "debug",
    }),
  ],
});

export default logger;
