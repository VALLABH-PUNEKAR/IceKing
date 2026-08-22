// src/middleware/core/errorHandler.ts
import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // Express requires next to be present for error handlers even if unused
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  console.error(`[${req.requestId}] Error:`, err.stack);

  res.status(500).json({
    error: 'Internal Server Error',
    requestId: req.requestId,
  });
};