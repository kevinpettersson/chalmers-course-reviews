import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

import dotenv from 'dotenv';
dotenv.config();

// resource behind the implemenation of the security layer. 
// https://www.digitalocean.com/community/tutorials/nodejs-jwt-expressjs#access-tokens-vs-refresh-tokens
const secret = process.env.JWT_SECRET as string;

/**
 * This will through an error if .env doens not containe the JWt_SCERET 
 */
if (!secret) {
  throw new Error('JWT_SECRET environment variable is not set');
}

/**
 * Generates a token that expires in 15 minutes.
 * 
 * @param payload - The data to include in the token.
 * @returns A token string.
 */
export function generateToken(payload: Record<string, any>): string {
  return jwt.sign(payload, secret, {
    expiresIn: '15m'
  });
}

/**
 * Verify the token with the secret
 * 
 * @param token - The data to include in the token.
 * @returns A record.
 */
export function verifyToken(token: string): Record<string, any> {
  return jwt.verify(token, secret) as Record<string, any>;
}

/**
 * Returns the payload that the token contains in this case its the Id of the user
 * 
 * @param token - The token to extract the id.
 * @returns Either an id or null if no id was found.
 */
export function getUserIdFromToken(token: string): string | null {
  try {
    const decoded = jwt.verify(token, secret) as { payload: string };
    return decoded.payload;

  } catch (err) {
    return null;
  }
}

/**
 * Middleware to authenticate JWT tokens in request headers.
 * 
 * Extracts the Bearer token from the Authorization header, verifies its validity,
 * and attaches the decoded payload to the request object for use in subsequent handlers.
 * Returns 401 if no token is present, or 403 if the token is invalid or expired.
 * 
 * @param req - Express request object containing headers
 * @param res - Express response object for sending status and JSON responses
 * @param next - Express next middleware function to continue the request chain
 * 
 * @returns Calls next() if token is valid, otherwise responds with error status
 */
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