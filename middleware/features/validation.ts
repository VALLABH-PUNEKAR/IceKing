// src/middleware/features/validation.ts
import { Request, Response, NextFunction } from 'express';

type ValidatorFn<T> = (data: unknown) => { success: boolean; data?: T; errors?: string[] };

// Higher-order middleware factory
export const validateBody = <T>(validator: ValidatorFn<T>) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = validator(req.body);

    if (!result.success) {
      res.status(400).json({
        error: 'Bad Request',
        details: result.errors,
      });
      return;
    }

    req.body = result.data; // Assign sanitized data
    next();
  };
};
