import http from "node:http"; // built-in Node.js module to create HTTP servers — no framework needed
import { appRouter } from "./Controllers/AppRouter.mjs"; // imports the main dispatch function that handles all incoming requests
import Config from "./Utils/Config.mjs"; // reads and validates environment variables
import { logger } from "./Utils/Logger.mjs"; // shared structured logger

const config = Config.getInstance();

const server = http.createServer(appRouter); // createServer is synchronous, no await needed

server.listen(config.port, () => {
  logger.info(`Server running on PORT:${config.port}`);
});