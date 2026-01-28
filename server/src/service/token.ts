import jwt from 'jsonwebtoken';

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