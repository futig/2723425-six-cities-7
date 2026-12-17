const ABSOLUTE_URL_PATTERN = /^(?:[a-z][a-z\d+\-.]*:)?\/\//i;
const DATA_URL_PREFIX = 'data:';
const STATIC_PATH_PREFIX = 'static/';
const UPLOAD_PATH_PREFIX = 'upload/';

export function getAbsoluteAssetUrl(baseUrl: string, assetPath?: string): string {
  if (!assetPath) {
    return '';
  }

  if (ABSOLUTE_URL_PATTERN.test(assetPath) || assetPath.startsWith(DATA_URL_PREFIX)) {
    return assetPath;
  }

  const normalizedBaseUrl = baseUrl.replace(/\/+$/, '');
  const normalizedPath = assetPath.replace(/^\/+/, '');

  if (normalizedPath.startsWith(STATIC_PATH_PREFIX) || normalizedPath.startsWith(UPLOAD_PATH_PREFIX)) {
    return `${normalizedBaseUrl}/${normalizedPath}`;
  }

  if (normalizedPath.includes('/')) {
    return `${normalizedBaseUrl}/${normalizedPath}`;
  }

  return `${normalizedBaseUrl}/${STATIC_PATH_PREFIX}${normalizedPath}`;
}
