import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

import dotenv from 'dotenv';
dotenv.config();

// resource behind the implemenation of the security layer. 
// https://www.digitalocean.com/community/tutorials/nodejs-jwt-expressjs#access-tokens-vs-refresh-tokens
const secret = process.env.JWT_SECRET as string;

if (!secret) {
  throw new Error('JWT_SECRET environment variable is not set');
}

export function generateToken(payload: Record<string, any>): string {
  return jwt.sign(payload, secret, {
    expiresIn: '15m'
  });
}

export function verifyToken(token: string): Record<string, any> {
  return jwt.verify(token, secret) as Record<string, any>;
}

export function getUserIdFromToken(token: string): string | null {
  try {
    const decoded = jwt.verify(token, secret) as { payload: string };
    return decoded.payload;

  } catch (err) {
    return null;
  }
}

export function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token missing' });
  }

  jwt.verify(token, secret, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }

    (req as any).user = decoded;
    next();
  });
}