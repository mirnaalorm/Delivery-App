import { HTTP_STATUS } from "../Utils/constants.mjs";
import { errorController } from "./ErrorController.mjs";

export class Router {
  #routes = []; // private array that stores all registered routes as { method, path, handler }

  add(method, path, handler) {
    this.#routes.push({
      method: method.toUpperCase(),
      path,
      handler,
    }); // registers a new route — normalizes HTTP method to uppercase
  }

  #notFound(req, res) {
    errorController(HTTP_STATUS.NOT_FOUND, req, res);
  }

  dispatch = async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`); // parses the full URL from the request
    const pathname = url.pathname; // extracts just the path portion, e.g. "/auth/login"
    const method = req.method; // extracts the HTTP method, e.g. "GET" or "POST"

    const match = this.#routes.find(
      (route) => route.method === method && route.path === pathname,
    );

    const handler = match ? match.handler : this.#notFound;

    try {
      await handler(req, res);
    } catch (error) {
      console.log(error);
      errorController(HTTP_STATUS.SERVER_ERROR, req, res);
    }
  };
}

export function createRouter() {
  return new Router();
}