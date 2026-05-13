import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirName = path.dirname(fileURLToPath(import.meta.url));
const LEVELS = Object.freeze({ DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 });

export default class Logger {
  #level;
  #logFile;

  constructor() {
    this.#level = process.env.LOG_LEVEL ?? "INFO";

    if (!LEVELS.hasOwnProperty(this.#level)) {
      this.#level = "INFO";
    }

    const logsDir = path.join(__dirName, "../Logs");

    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }

    this.#logFile = fs.createWriteStream(
      path.join(logsDir, "app.log"),
      { flags: "a" }
    );
  }

  #write(level, message) {
    if (LEVELS[level] < LEVELS[this.#level]) return;

    const timestamp = new Date().toISOString();
    const formatted = `[${timestamp}] [${level}] ${message}`;

    console.log(formatted);
    this.#logFile.write(formatted + "\n");
  }

  debug(message) {
    this.#write("DEBUG", message);
  }

  info(message) {
    this.#write("INFO", message);
  }

  warn(message) {
    this.#write("WARN", message);
  }

  error(message) {
    this.#write("ERROR", message);
  }
}

export const logger = new Logger();