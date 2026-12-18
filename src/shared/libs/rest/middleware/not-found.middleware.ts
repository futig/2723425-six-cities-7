import { NextFunction, Request, Response } from 'express';
import { getReasonPhrase, StatusCodes } from 'http-status-codes';
import { createErrorObject } from '../../../helpers/index.js';
import { Middleware } from './middleware.interface.js';

export class NotFoundMiddleware implements Middleware {
  public execute(_req: Request, res: Response, _next: NextFunction): void {
    res
      .status(StatusCodes.NOT_FOUND)
      .json(createErrorObject(getReasonPhrase(StatusCodes.NOT_FOUND)));
  }
}
