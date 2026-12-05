import { MAX_PERCENT_STARS_WIDTH, STARS_COUNT } from './const';

const BACKEND_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

export const formatDate = (date: string) => new Intl.DateTimeFormat(
  'en-US',
  {'month':'long','year':'numeric'}
).format( new Date(date) );

export const getStarsWidth = (rating: number) => {
  const normalizedRating = Math.max(0, Math.min(STARS_COUNT, rating));

  return `${(MAX_PERCENT_STARS_WIDTH * normalizedRating) / STARS_COUNT}%`;
};

export const getAssetUrl = (path?: string): string => {
  if (!path) {
    return '';
  }

  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  const normalizedPath = path.replace(/^\/+/, '');

  if (normalizedPath.startsWith('static/') || normalizedPath.startsWith('upload/')) {
    return `${BACKEND_URL.replace(/\/+$/, '')}/${normalizedPath}`;
  }

  if (normalizedPath.includes('/')) {
    return `${window.location.origin}/${normalizedPath}`;
  }

  return `${BACKEND_URL.replace(/\/+$/, '')}/static/${normalizedPath}`;
};

export const getRandomElement = <T>(array: readonly T[]): T => array[Math.floor(Math.random() * array.length)];
export const pluralize = (str: string, count: number) => count === 1 ? str : `${str}s`;
export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

export class Token {
  private static _name = 'six-cities-auth-token';

  static get() {
    const token = localStorage.getItem(this._name);

    return token ?? '';
  }

  static save(token: string) {
    localStorage.setItem(this._name, token);
  }

  static drop() {
    localStorage.removeItem(this._name);
  }
}
