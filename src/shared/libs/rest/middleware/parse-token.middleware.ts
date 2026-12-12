import { NextFunction, Request, Response } from 'express';
import { createSecretKey } from 'node:crypto';
import { jwtVerify } from 'jose';
import { StatusCodes } from 'http-status-codes';
import { Middleware } from './middleware.interface.js';
import { HttpError } from '../errors/index.js';
import { TokenPayload } from '../../../modules/auth/types/token-payload.type.js';
import { JWT_ALGORITHM } from '../../../modules/auth/auth.constant.js';

const BEARER_SCHEME = 'bearer';

function getBearerToken(authorizationHeader?: string): string | null {
  if (!authorizationHeader) {
    return null;
  }

  const [scheme, token, ...rest] = authorizationHeader.split(' ');

  if (scheme?.toLowerCase() !== BEARER_SCHEME || !token || rest.length > 0) {
    return null;
  }

  return token;
}

function isTokenPayload(payload: unknown): payload is TokenPayload {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    'id' in payload &&
    typeof payload.id === 'string' &&
    'email' in payload &&
    typeof payload.email === 'string'
  );
}

export class ParseTokenMiddleware implements Middleware {
  private readonly secretKey: ReturnType<typeof createSecretKey>;

  constructor(jwtSecret: string) {
    this.secretKey = createSecretKey(jwtSecret, 'utf-8');
  }

  public async execute(req: Request, _res: Response, next: NextFunction): Promise<void> {
    const token = getBearerToken(req.headers.authorization);

    if (!token) {
      if (req.headers.authorization) {
        throw new HttpError(
          StatusCodes.UNAUTHORIZED,
          'Invalid Authorization header.',
          'ParseTokenMiddleware',
        );
      }

      return next();
    }

    try {
      const { payload } = await jwtVerify(token, this.secretKey, {
        algorithms: [JWT_ALGORITHM],
      });

      if (!isTokenPayload(payload)) {
        throw new Error('Unexpected token payload.');
      }

      req.tokenPayload = {
        id: payload.id,
        email: payload.email,
      };
    } catch {
      throw new HttpError(
        StatusCodes.UNAUTHORIZED,
        'Invalid token.',
        'ParseTokenMiddleware',
      );
    }

    next();
  }
}
