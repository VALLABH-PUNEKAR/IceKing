// src/middleware/auth/authorize.ts
import { Request, Response, NextFunction } from 'express';

export const authorize = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(403).json({ error: 'Forbidden: Insufficient permissions' });
      return;
    }
    next();
  };
};

// Usage when launching a new feature:
// router.post('/v1/billing', authenticate, authorize(['BILLING_ADMIN']), handleBilling);