// src/middleware/index.ts
import { authenticate } from './auth/authenticate';
import { authorize } from './auth/authorize';

// Pipeline for Admin-only routes
export const requireAdmin = [authenticate, authorize(['ADMIN'])];

// Pipeline for Premium feature access
export const requireSubscription = [authenticate, checkActiveSubscription];