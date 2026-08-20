// src/middleware/core/requestId.ts
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

export const requestIdMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const traceId = (req.headers['x-request-id'] as string) || randomUUID();
  req.requestId = traceId;
  res.setHeader('X-Request-ID', traceId);
  next();
};