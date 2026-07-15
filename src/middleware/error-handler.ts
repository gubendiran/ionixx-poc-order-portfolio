import type { ErrorRequestHandler, RequestHandler } from "express";
import { AppError } from "../common/app-error";
import { logger } from "../config/logger";

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(new AppError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const message =
    error instanceof AppError ? error.message : "Internal server error";

  if (statusCode >= 500) {
    logger.error({ err: error, method: req.method, url: req.originalUrl }, message);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(error instanceof AppError && error.details
        ? { details: error.details }
        : {})
    }
  });
};
