import 'reflect-metadata';
import { Container } from 'inversify';
import { createRestApplicationContainer, RestApplication } from './rest/index.js';
import { createUserContainer } from './shared/modules/user/index.js';
import { createOfferContainer } from './shared/modules/offer/index.js';
import { createCommentContainer } from './shared/modules/comment/index.js';
import { createFavoriteContainer } from './shared/modules/favorite/index.js';
import { createImageContainer } from './shared/modules/image/index.js';
import { createAuthContainer } from './shared/modules/auth/index.js';
import { Component } from './shared/types/index.js';

async function main() {
  const container = new Container();
  container.load(
    createRestApplicationContainer(),
    createUserContainer(),
    createOfferContainer(),
    createCommentContainer(),
    createFavoriteContainer(),
    createImageContainer(),
    createAuthContainer(),
  );

  const application = container.get<RestApplication>(Component.RestApplication);
  await application.init();
}

main();
