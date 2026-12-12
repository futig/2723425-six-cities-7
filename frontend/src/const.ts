import type { CityName, Location, OfferPreview, SortName } from './types/types';

export const CITIES = [
  'Paris',
  'Cologne',
  'Brussels',
  'Amsterdam',
  'Hamburg',
  'Dusseldorf',
] as const;
export const TYPES = ['apartment', 'room', 'house', 'hotel'] as const;
export const GOODS = [
  'Breakfast',
  'Air conditioning',
  'Laptop friendly workspace',
  'Baby seat',
  'Washer',
  'Towels',
  'Fridge',
] as const;

export const UserType = {
  Regular: 'regular',
  Pro: 'pro',
} as const;

export const STARS_COUNT = 5;
export const MAX_PERCENT_STARS_WIDTH = 100;

export const OFFER_TITLE_MIN_LENGTH = 10;
export const OFFER_TITLE_MAX_LENGTH = 100;
export const OFFER_DESCRIPTION_MIN_LENGTH = 20;
export const OFFER_DESCRIPTION_MAX_LENGTH = 1024;
export const OFFER_IMAGES_COUNT = 6;
export const OFFER_BEDROOMS_MIN = 1;
export const OFFER_BEDROOMS_MAX = 8;
export const OFFER_ADULTS_MIN = 1;
export const OFFER_ADULTS_MAX = 10;
export const OFFER_PRICE_MIN = 100;
export const OFFER_PRICE_MAX = 100000;
export const MIN_OFFER_RATING = 0;
export const OFFER_RATING_PRECISION_FACTOR = 10;
export const NUMBER_INPUT_STEP = 1;

export const USER_NAME_MIN_LENGTH = 1;
export const USER_NAME_MAX_LENGTH = 15;
export const PASSWORD_MIN_LENGTH = 6;
export const PASSWORD_MAX_LENGTH = 12;

export const MAP_ICON_SIZE: [number, number] = [40, 40];
export const MAP_ICON_ANCHOR: [number, number] = [20, 40];

export const CARD_IMAGE_WIDTH = 260;
export const CARD_IMAGE_HEIGHT = 200;
export const CARD_IMAGE_MINI_WIDTH = 150;
export const CARD_IMAGE_MINI_HEIGHT = 110;

export const BOOKMARK_ICON_WIDTH = 18;
export const BOOKMARK_ICON_HEIGHT = 19;
export const BOOKMARK_PROPERTY_ICON_WIDTH = 31;
export const BOOKMARK_PROPERTY_ICON_HEIGHT = 33;

export const HEADER_LOGO_WIDTH = 81;
export const HEADER_LOGO_HEIGHT = 41;
export const HEADER_AVATAR_SIZE = 20;
export const FOOTER_LOGO_WIDTH = 64;
export const FOOTER_LOGO_HEIGHT = 33;
export const PROPERTY_AVATAR_SIZE = 74;
export const REVIEW_AVATAR_SIZE = 54;
export const REVIEW_STAR_WIDTH = 37;
export const REVIEW_STAR_HEIGHT = 33;

export const URL_MARKER_DEFAULT = 'img/pin.svg';
export const URL_MARKER_CURRENT = 'img/pin-active.svg';
export const ZOOM = 13;

export const MAX_COMMENTS = 50;
export const MIN_COMMENT_LENGTH = 5;
export const MAX_COMMENT_LENGTH = 1024;

export enum AppRoute {
  Root = '/',
  Login = '/login',
  Register = '/register',
  Favorites = '/favorites',
  Property = '/offer',
  Add = '/add',
  Edit = '/edit',
  NotFound = '/404',
}

export enum ApiRoute {
  Offers = '/offers',
  Premium = '/offers/premium',
  Favorites = '/favorites',
  Login = '/users/login',
  Register = '/users/register',
  Avatar = '/users/avatar',
}

export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN',
}

export enum Sorting {
  Popular = 'Popular',
  PriceIncrease = 'Price: low to high',
  PriceDecrease = 'Price: high to low',
  TopRated = 'Top rated first',
}

export enum StoreSlice {
  SiteData = 'SITE_DATA',
  SiteProcess = 'SITE_PROCESS',
  UserProcess = 'USER_PROCESS',
}

export enum HttpCode {
  NotFound = 404,
  NoAuth = 401,
}

export enum SubmitStatus {
  Still = 'STILL',
  Pending = 'PENDING',
  Fulfilled = 'FULFILLED',
  Rejected = 'REJECTED',
}

export const comparators: {
  [key in SortName]: (a: OfferPreview, b: OfferPreview) => number;
} = {
  Popular: () => 0,
  PriceIncrease: (a, b) => a.price - b.price,
  PriceDecrease: (a, b) => b.price - a.price,
  TopRated: (a, b) => b.rating - a.rating,
};

export const cityLocations: { [key in CityName]: Location } = {
  Paris: {
    latitude: 48.85661,
    longitude: 2.351499,
  },
  Cologne: {
    latitude: 50.938361,
    longitude: 6.959974,
  },
  Brussels: {
    latitude: 50.846557,
    longitude: 4.351697,
  },
  Amsterdam: {
    latitude: 52.370216,
    longitude: 4.895168,
  },
  Hamburg: {
    latitude: 53.550341,
    longitude: 10.000654,
  },
  Dusseldorf: {
    latitude: 51.225402,
    longitude: 6.776314,
  },
};
