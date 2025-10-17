import { Request, Response, NextFunction } from "express";

export interface ApiError extends Error {
  status?: number;
  details?: any;
}

export function errorHandler(err: ApiError, req: Request, res: Response, next: NextFunction) {
  const status = err.status && Number.isInteger(err.status) ? err.status : 500;
  res.status(status).json({
    success: false,
    error: {
      message: err.message || "Internal Server Error",
      details: err.details || null
    }
  });
}