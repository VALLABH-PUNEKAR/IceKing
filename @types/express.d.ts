// src/@types/express.d.ts
import { UserPayload } from '../types/user';

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
      user?: UserPayload;
    }
  }
}

export {};