import { injectable } from 'inversify';
import { Router } from 'express';
import asyncHandler from 'express-async-handler';
import { Controller } from './controller.interface.js';
import { Route } from '../types/route.interface.js';
import { Logger } from '../../logger/index.js';

@injectable()
export abstract class BaseController implements Controller {
  private readonly routerInstance: Router;

  constructor(
    protected readonly logger: Logger
  ) {
    this.routerInstance = Router();
  }

  public get router(): Router {
    return this.routerInstance;
  }

  public addRoute(route: Route): void {
    const wrappedHandler = asyncHandler(route.handler.bind(this));
    const middlewareHandlers = route.middlewares?.map(
      (middleware) => asyncHandler(middleware.execute.bind(middleware)),
    ) ?? [];
    const handlers = [...middlewareHandlers, wrappedHandler];

    this.routerInstance[route.method](route.path, handlers);
    this.logger.info(`Route registered: ${route.method.toUpperCase()} ${route.path}`);
  }
}
