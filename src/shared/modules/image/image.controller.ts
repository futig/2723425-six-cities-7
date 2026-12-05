import { inject, injectable } from 'inversify';
import { Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import {
  BaseController,
  HttpError,
  HttpMethod,
  PrivateRouteMiddleware,
  UploadFileMiddleware,
} from '../../libs/rest/index.js';
import { Logger } from '../../libs/logger/index.js';
import { Config, RestSchema } from '../../libs/config/index.js';
import { Component } from '../../types/index.js';
import { fillDTO } from '../../helpers/index.js';
import { ImageRdo } from './rdo/image.rdo.js';
import { UploadImageRequest } from './image-request.type.js';

@injectable()
export class ImageController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: Logger,
    @inject(Component.Config) private readonly config: Config<RestSchema>,
  ) {
    super(logger);
    this.logger.info('Register routes for ImageController…');

    this.addRoute({
      path: '/',
      method: HttpMethod.Post,
      handler: this.upload,
      middlewares: [
        new PrivateRouteMiddleware(),
        new UploadFileMiddleware(this.config.get('UPLOAD_DIRECTORY'), 'image'),
      ],
    });
  }

  public async upload({ file, protocol, host }: UploadImageRequest, res: Response): Promise<void> {
    if (!file) {
      throw new HttpError(
        StatusCodes.BAD_REQUEST,
        'Image file is required.',
        'ImageController',
      );
    }

    const url = `${protocol}://${host}/upload/${file.filename}`;
    this.created(res, fillDTO(ImageRdo, { url }));
  }
}
