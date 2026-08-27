import { createStart, createMiddleware } from "@tanstack/react-start";
import { getRouter } from "./router";

const requestLogger = createMiddleware().server(async ({ next, request }) => {
  console.log(`${request.method} ${request.url}`);
  return next();
});

export const startInstance = createStart(() => ({
  requestMiddleware: [requestLogger],
  getRouter,
}));
