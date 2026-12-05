import { ContainerModule } from 'inversify';
import { ImageController } from './image.controller.js';
import { Controller } from '../../libs/rest/index.js';
import { Component } from '../../types/index.js';

export function createImageContainer(): ContainerModule {
  return new ContainerModule(({ bind }) => {
    bind<Controller>(Component.ImageController).to(ImageController).inSingletonScope();
  });
}
