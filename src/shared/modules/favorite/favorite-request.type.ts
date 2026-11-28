import { Request } from 'express';
import { RequestBody } from '../../libs/rest/index.js';
import { ParamOfferId } from '../offer/offer-request.type.js';

export type FavoriteIndexRequest = Request<
  Record<string, never>,
  RequestBody,
  RequestBody
>;

export type FavoriteOfferRequest = Request<
  ParamOfferId,
  RequestBody,
  RequestBody
>;
