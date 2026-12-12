import { inject, injectable } from 'inversify';
import { Response } from 'express';
import { DocumentType } from '@typegoose/typegoose';
import { StatusCodes } from 'http-status-codes';
import {
  BaseController,
  DocumentExistsMiddleware,
  HttpError,
  HttpMethod,
  PrivateRouteMiddleware,
  sendCreated,
  sendNoContent,
  sendOk,
  ValidateDtoMiddleware,
  ValidateObjectIdMiddleware,
} from '../../libs/rest/index.js';
import { Logger } from '../../libs/logger/index.js';
import { Component, isCity } from '../../types/index.js';
import { fillDTO } from '../../helpers/index.js';
import { OfferService } from './offer-service.interface.js';
import { OfferEntity } from './offer.entity.js';
import { CreateOfferDto } from './dto/create-offer.dto.js';
import { UpdateOfferDto } from './dto/update-offer.dto.js';
import { UserService } from '../user/index.js';
import { OfferPreviewRdo } from './rdo/offer-preview.rdo.js';
import { OfferRdo } from './rdo/offer.rdo.js';
import { DELETE_OFFER_ACTION, EDIT_OFFER_ACTION, MIN_OFFER_LIMIT } from './offer.constant.js';
import {
  CreateOfferRequest,
  IndexOffersRequest,
  OfferIdRequest,
  PremiumOffersRequest,
  UpdateOfferRequest,
} from './offer-request.type.js';

@injectable()
export class OfferController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: Logger,
    @inject(Component.OfferService) private readonly offerService: OfferService,
    @inject(Component.UserService) private readonly userService: UserService,
  ) {
    super(logger);
    this.logger.info('Register routes for OfferController…');

    this.addRoute({ path: '/', method: HttpMethod.Get, handler: this.index });
    this.addRoute({
      path: '/',
      method: HttpMethod.Post,
      handler: this.create,
      middlewares: [
        new PrivateRouteMiddleware(),
        new ValidateDtoMiddleware(CreateOfferDto),
      ],
    });
    this.addRoute({ path: '/premium', method: HttpMethod.Get, handler: this.getPremium });
    this.addRoute({
      path: '/:offerId',
      method: HttpMethod.Get,
      handler: this.show,
      middlewares: [
        new ValidateObjectIdMiddleware('offerId'),
        new DocumentExistsMiddleware(this.offerService, 'Offer', 'offerId'),
      ],
    });
    this.addRoute({
      path: '/:offerId',
      method: HttpMethod.Patch,
      handler: this.update,
      middlewares: [
        new PrivateRouteMiddleware(),
        new ValidateObjectIdMiddleware('offerId'),
        new ValidateDtoMiddleware(UpdateOfferDto),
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

  private async getFavoriteIds(userId?: string): Promise<Set<string>> {
    const favoriteIds = userId
      ? await this.userService.findFavoriteIds(userId)
      : [];

    return new Set(favoriteIds);
  }

  private static addFavoriteFlags(
    offers: DocumentType<OfferEntity>[],
    favoriteIds: Set<string>,
  ): Array<Record<string, unknown>> {
    return offers.map((offer) => ({
      ...offer.toObject({ virtuals: true }),
      isFavorite: favoriteIds.has(offer.id),
    }));
  }

  private async assertAuthor(offerId: string, userId: string, action: string): Promise<void> {
    if (!await this.offerService.isAuthor(offerId, userId)) {
      throw new HttpError(
        StatusCodes.FORBIDDEN,
        `Only the author can ${action} this offer.`,
        'OfferController',
      );
    }
  }

  public async index({ query, tokenPayload }: IndexOffersRequest, res: Response): Promise<void> {
    const limit = query.limit === undefined ? undefined : Number(query.limit);

    if (limit !== undefined && (!Number.isInteger(limit) || limit < MIN_OFFER_LIMIT)) {
      throw new HttpError(
        StatusCodes.BAD_REQUEST,
        `Invalid limit "${query.limit}". Expected a positive integer.`,
        'OfferController',
      );
    }

    const offers = await this.offerService.find(limit);
    const favoriteIds = await this.getFavoriteIds(tokenPayload?.id);

    sendOk(res, fillDTO(OfferPreviewRdo, OfferController.addFavoriteFlags(offers, favoriteIds)));
  }

  public async create({ body, tokenPayload }: CreateOfferRequest, res: Response): Promise<void> {
    const result = await this.offerService.create({
      ...body,
      authorId: tokenPayload!.id,
      postDate: new Date(),
    });
    const offer = await this.offerService.findById(result.id);
    const favoriteIds = await this.getFavoriteIds(tokenPayload!.id);

    sendCreated(res, fillDTO(OfferRdo, OfferController.addFavoriteFlags([offer!], favoriteIds)[0]));
  }

  public async getPremium({ query, tokenPayload }: PremiumOffersRequest, res: Response): Promise<void> {
    const city = isCity(query.city ?? '');

    if (!city) {
      throw new HttpError(
        StatusCodes.BAD_REQUEST,
        `Unknown city "${query.city}".`,
        'OfferController',
      );
    }

    const offers = await this.offerService.findPremiumByCity(city);
    const favoriteIds = await this.getFavoriteIds(tokenPayload?.id);

    sendOk(res, fillDTO(OfferPreviewRdo, OfferController.addFavoriteFlags(offers, favoriteIds)));
  }

  public async show({ params, tokenPayload }: OfferIdRequest, res: Response): Promise<void> {
    const offer = await this.offerService.findById(params.offerId);
    const favoriteIds = await this.getFavoriteIds(tokenPayload?.id);

    sendOk(res, fillDTO(OfferRdo, OfferController.addFavoriteFlags([offer!], favoriteIds)[0]));
  }

  public async update({ params, body, tokenPayload }: UpdateOfferRequest, res: Response): Promise<void> {
    await this.assertAuthor(params.offerId, tokenPayload!.id, EDIT_OFFER_ACTION);
    const offer = await this.offerService.updateById(params.offerId, body);
    const favoriteIds = await this.getFavoriteIds(tokenPayload!.id);

    sendOk(res, fillDTO(OfferRdo, OfferController.addFavoriteFlags([offer!], favoriteIds)[0]));
  }

  public async remove({ params, tokenPayload }: OfferIdRequest, res: Response): Promise<void> {
    await this.assertAuthor(params.offerId, tokenPayload!.id, DELETE_OFFER_ACTION);
    await this.offerService.deleteById(params.offerId);
    sendNoContent(res);
  }
}
