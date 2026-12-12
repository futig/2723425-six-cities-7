const MONGO_AUTH_SOURCE = 'admin';

export function getMongoURI(
  username: string,
  password: string,
  host: string,
  port: number | string,
  databaseName: string,
): string {
  return `mongodb://${encodeURIComponent(username)}:${encodeURIComponent(password)}@${host}:${port}/${databaseName}?authSource=${MONGO_AUTH_SOURCE}`;
}
