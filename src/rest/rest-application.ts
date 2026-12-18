import { inject, injectable } from 'inversify';
import express, { Express } from 'express';
import cors from 'cors';
import { mkdirSync } from 'node:fs';
import { Logger } from '../shared/libs/logger/index.js';
import { Config, RestSchema } from '../shared/libs/config/index.js';
import { DatabaseClient } from '../shared/libs/database-client/index.js';
import { Controller, ExceptionFilter, NotFoundMiddleware, ParseTokenMiddleware } from '../shared/libs/rest/index.js';
import { getMongoURI } from '../shared/helpers/index.js';
import { Component } from '../shared/types/index.js';

const USERS_PATH = '/users';
const OFFERS_PATH = '/offers';
const FAVORITES_PATH = '/favorites';
const STATIC_PATH = '/static';
const UPLOAD_PATH = '/upload';

@injectable()
export class RestApplication {
  private readonly server: Express;

  constructor(
    @inject(Component.Logger) private readonly logger: Logger,
    @inject(Component.Config) private readonly config: Config<RestSchema>,
    @inject(Component.DatabaseClient) private readonly databaseClient: DatabaseClient,
    @inject(Component.ExceptionFilter) private readonly exceptionFilter: ExceptionFilter,
    @inject(Component.UserController) private readonly userController: Controller,
    @inject(Component.OfferController) private readonly offerController: Controller,
    @inject(Component.FavoriteController) private readonly favoriteController: Controller,
    @inject(Component.CommentController) private readonly commentController: Controller,
  ) {
    this.server = express();
  }

  private async initDb(): Promise<void> {
    const mongoUri = getMongoURI(
      this.config.get('DB_USER'),
      this.config.get('DB_PASSWORD'),
      this.config.get('DB_HOST'),
      this.config.get('DB_PORT'),
      this.config.get('DB_NAME'),
    );

    return this.databaseClient.connect(mongoUri);
  }

  private initMiddleware(): void {
    const uploadDirectory = this.config.get('UPLOAD_DIRECTORY');
    const parseTokenMiddleware = new ParseTokenMiddleware(this.config.get('JWT_SECRET'));
    mkdirSync(uploadDirectory, { recursive: true });

    this.server.use(cors());
    this.server.use(express.json());
    this.server.use(STATIC_PATH, express.static(this.config.get('STATIC_DIRECTORY_PATH')));
    this.server.use(UPLOAD_PATH, express.static(uploadDirectory));
    this.server.use(parseTokenMiddleware.execute.bind(parseTokenMiddleware));
  }

  private initControllers(): void {
    this.server.use(USERS_PATH, this.userController.router);
    this.server.use(OFFERS_PATH, this.offerController.router);
    this.server.use(OFFERS_PATH, this.commentController.router);
    this.server.use(FAVORITES_PATH, this.favoriteController.router);
  }

  private initNotFoundHandler(): void {
    const notFoundMiddleware = new NotFoundMiddleware();
    this.server.use(notFoundMiddleware.execute.bind(notFoundMiddleware));
  }

  private initExceptionFilters(): void {
    this.server.use(this.exceptionFilter.handle.bind(this.exceptionFilter));
  }

  private initServer(): Promise<void> {
    const port = this.config.get('PORT');

    return new Promise((resolve, reject) => {
      this.server.listen(port, (error) => (error ? reject(error) : resolve()));
    });
  }

  public async init(): Promise<void> {
    let isDatabaseConnected = false;

    try {
      this.logger.info('Application initialization');

      this.logger.info('Init database…');
      await this.initDb();
      isDatabaseConnected = true;
      this.logger.info('Init database completed');

      this.logger.info('Init app-level middleware…');
      this.initMiddleware();
      this.logger.info('App-level middleware initialization completed');

      this.logger.info('Init controllers…');
      this.initControllers();
      this.logger.info('Controllers initialization completed');

      this.logger.info('Init not found handler…');
      this.initNotFoundHandler();
      this.logger.info('Not found handler initialization completed');

      this.logger.info('Init exception filters…');
      this.initExceptionFilters();
      this.logger.info('Exception filters initialization completed');

      this.logger.info('Try to init server…');
      await this.initServer();
      this.logger.info(`Server started on ${this.config.get('PUBLIC_URL')}`);
    } catch (error: unknown) {
      if (isDatabaseConnected) {
        await this.databaseClient.disconnect();
      }

      throw error;
    }
  }
}
