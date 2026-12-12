const ABSOLUTE_URL_PATTERN = /^(?:[a-z][a-z\d+\-.]*:)?\/\//i;

export function toAbsoluteAssetUrl(baseUrl: string, assetPath?: string): string {
  if (!assetPath) {
    return '';
  }

  if (ABSOLUTE_URL_PATTERN.test(assetPath) || assetPath.startsWith('data:')) {
    return assetPath;
  }

  const normalizedBaseUrl = baseUrl.replace(/\/+$/, '');
  const normalizedPath = assetPath.replace(/^\/+/, '');

  if (normalizedPath.startsWith('static/') || normalizedPath.startsWith('upload/')) {
    return `${normalizedBaseUrl}/${normalizedPath}`;
  }

  if (normalizedPath.includes('/')) {
    return `${normalizedBaseUrl}/${normalizedPath}`;
  }

  return `${normalizedBaseUrl}/static/${normalizedPath}`;
}
