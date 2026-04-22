import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service.js';
import { env } from '../../config/env.js';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
};

export const AuthController = {
  signup: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { user, token } = await AuthService.signup(req.body);
      res.cookie('token', token, COOKIE_OPTIONS);
      res.status(201).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  },

  login: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { user, token } = await AuthService.login(req.body);
      res.cookie('token', token, COOKIE_OPTIONS);
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  },

  logout: async (_req: Request, res: Response) => {
    res.clearCookie('token', { path: '/' });
    res.json({ success: true, message: 'Logged out successfully' });
  },

  getMe: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await AuthService.getMe(req.userId!);
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  },
};
