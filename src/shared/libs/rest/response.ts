import { Response } from 'express';
import { StatusCodes } from 'http-status-codes';

function send<T>(res: Response, statusCode: number, data: T): void {
  res
    .status(statusCode)
    .json(data);
}

export function sendOk<T>(res: Response, data: T): void {
  send(res, StatusCodes.OK, data);
}

export function sendCreated<T>(res: Response, data: T): void {
  send(res, StatusCodes.CREATED, data);
}

export function sendNoContent(res: Response): void {
  res
    .status(StatusCodes.NO_CONTENT)
    .end();
}
