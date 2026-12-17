import { Response } from 'express';
import { inject, injectable } from 'inversify';
import { fillDTO } from '../../helpers/index.js';
import { Logger } from '../../libs/logger/index.js';
import {
  BaseController,
  DocumentExistsMiddleware,
  HttpMethod,
  PrivateRouteMiddleware,
  sendOk,
  ValidateObjectIdMiddleware,
} from '../../libs/rest/index.js';
import { Component } from '../../types/index.js';
import { OfferPreviewRdo, OfferRdo, OfferService } from '../offer/index.js';
import { UserService } from '../user/index.js';
import { FavoriteIndexRequest, FavoriteOfferRequest } from './favorite-request.type.js';

@injectable()
export class FavoriteController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: Logger,
    @inject(Component.OfferService) private readonly offerService: OfferService,
    @inject(Component.UserService) private readonly userService: UserService,
  ) {
    super(logger);
    this.logger.info('Register routes for FavoriteController…');

    this.addRoute({
      path: '/',
      method: HttpMethod.Get,
      handler: this.index,
      middlewares: [new PrivateRouteMiddleware()],
    });
    this.addRoute({
      path: '/:offerId',
      method: HttpMethod.Post,
      handler: this.add,
      middlewares: [
        new PrivateRouteMiddleware(),
        new ValidateObjectIdMiddleware('offerId'),
        new DocumentExistsMiddleware(this.offerService, 'Offer', 'offerId'),
      ],
    });
    this.addRoute({
      path: '/:offerId',
      method: HttpMethod.Delete,
      handler: this.remove,
      middlewares: [
        new PrivateRouteMiddleware(),
        new ValidateObjectIdMiddleware('offerId'),
        new DocumentExistsMiddleware(this.offerService, 'Offer', 'offerId'),
      ],
    });
  }

  private async updateStatus(
    res: Response,
    offerId: string,
    userId: string,
    isFavorite: boolean,
  ): Promise<void> {
    const offer = (await this.offerService.findById(offerId))!;

    await (isFavorite
      ? this.userService.addToFavorites(userId, offerId)
      : this.userService.removeFromFavorites(userId, offerId));

    sendOk(res, fillDTO(OfferRdo, {
      ...offer.toObject({ virtuals: true }),
      isFavorite,
    }));
  }

  public async index({ tokenPayload }: FavoriteIndexRequest, res: Response): Promise<void> {
    const offers = await this.offerService.findFavorites(tokenPayload!.id);
    const favorites = offers.map((offer) => ({
      ...offer.toObject({ virtuals: true }),
      isFavorite: true,
    }));

    sendOk(res, fillDTO(OfferPreviewRdo, favorites));
  }

  public async add({ params, tokenPayload }: FavoriteOfferRequest, res: Response): Promise<void> {
    await this.updateStatus(res, params.offerId, tokenPayload!.id, true);
  }

  public async remove({ params, tokenPayload }: FavoriteOfferRequest, res: Response): Promise<void> {
    await this.updateStatus(res, params.offerId, tokenPayload!.id, false);
  }
}
