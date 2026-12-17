import convict from 'convict';
import validator from 'convict-format-with-validator';

convict.addFormats(validator);

export type RestSchema = {
  PORT: number;
  PUBLIC_URL: string;
  DB_HOST: string;
  DB_PORT: number;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  SALT: string;
  JWT_SECRET: string;
  UPLOAD_DIRECTORY: string;
  STATIC_DIRECTORY_PATH: string;
};

export function createConfigRestSchema() {
  return convict<RestSchema>({
    PORT: {
      doc: 'Port for incoming connections',
      format: 'port',
      env: 'PORT',
      default: null,
    },
    PUBLIC_URL: {
      doc: 'Public URL of the service used to build absolute asset links',
      format: String,
      env: 'PUBLIC_URL',
      default: null,
    },
    DB_HOST: {
      doc: 'IP address of the database server (MongoDB)',
      format: 'ipaddress',
      env: 'DB_HOST',
      default: null,
    },
    DB_PORT: {
      doc: 'Port to connect to the database server (MongoDB)',
      format: 'port',
      env: 'DB_PORT',
      default: null,
    },
    DB_USER: {
      doc: 'Username to connect to the database',
      format: String,
      env: 'DB_USER',
      default: null,
    },
    DB_PASSWORD: {
      doc: 'Password to connect to the database',
      format: String,
      env: 'DB_PASSWORD',
      default: null,
    },
    DB_NAME: {
      doc: 'Database name (MongoDB)',
      format: String,
      env: 'DB_NAME',
      default: null,
    },
    SALT: {
      doc: 'Salt for password hash',
      format: String,
      env: 'SALT',
      default: null,
    },
    JWT_SECRET: {
      doc: 'Secret for signing JWT',
      format: String,
      env: 'JWT_SECRET',
      default: null,
    },
    UPLOAD_DIRECTORY: {
      doc: 'Directory for uploaded files',
      format: String,
      env: 'UPLOAD_DIRECTORY',
      default: null,
    },
    STATIC_DIRECTORY_PATH: {
      doc: 'Path to directory with static resources',
      format: String,
      env: 'STATIC_DIRECTORY_PATH',
      default: null,
    },
  });
}
