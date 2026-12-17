import { API_URL } from './config';
import { MAX_PERCENT_STARS_WIDTH, MIN_OFFER_RATING, STARS_COUNT } from './const';

const STATIC_PATH_PREFIX = 'static/';
const UPLOAD_PATH_PREFIX = 'upload/';
const DATA_URL_PREFIX = 'data:';

export const formatDate = (date: string) => new Intl.DateTimeFormat(
  'en-US',
  {'month':'long','year':'numeric'}
).format( new Date(date) );

export const getStarsWidth = (rating: number) => {
  const normalizedRating = Math.max(MIN_OFFER_RATING, Math.min(STARS_COUNT, rating));

  return `${(MAX_PERCENT_STARS_WIDTH * normalizedRating) / STARS_COUNT}%`;
};

export const getAssetUrl = (path?: string): string => {
  if (!path) {
    return '';
  }

  if (/^(https?:)?\/\//i.test(path) || path.startsWith(DATA_URL_PREFIX)) {
    return path;
  }

  const normalizedPath = path.replace(/^\/+/, '');

  if (normalizedPath.startsWith(STATIC_PATH_PREFIX) || normalizedPath.startsWith(UPLOAD_PATH_PREFIX)) {
    return `${API_URL}/${normalizedPath}`;
  }

  if (normalizedPath.includes('/')) {
    return `${window.location.origin}/${normalizedPath}`;
  }

  return `${API_URL}/${STATIC_PATH_PREFIX}${normalizedPath}`;
};

export const getRandomElement = <T>(array: readonly T[]): T => array[Math.floor(Math.random() * array.length)];
export const pluralize = (str: string, count: number) => count === 1 ? str : `${str}s`;
export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

export class Token {
  private static storageKey = 'six-cities-auth-token';

  static get() {
    const token = localStorage.getItem(this.storageKey);

    return token ?? '';
  }

  static save(token: string) {
    localStorage.setItem(this.storageKey, token);
  }

  static drop() {
    localStorage.removeItem(this.storageKey);
  }
}
