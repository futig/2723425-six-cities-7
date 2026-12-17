import { config } from 'dotenv';
import { inject, injectable } from 'inversify';
import { Config } from './config.interface.js';
import { createConfigRestSchema, RestSchema } from './rest-schema.js';
import { Logger } from '../logger/index.js';
import { Component } from '../../types/index.js';

@injectable()
export class RestConfig implements Config<RestSchema> {
  private readonly config: RestSchema;

  constructor(
    @inject(Component.Logger) private readonly logger: Logger
  ) {
    const parsedOutput = config({ quiet: true });

    if (parsedOutput.error) {
      this.logger.warn('.env file not found. Using process environment variables.');
    } else {
      this.logger.info('.env file found and successfully parsed!');
    }

    const configRestSchema = createConfigRestSchema();
    configRestSchema.load({});
    configRestSchema.validate({ allowed: 'strict' });

    this.config = configRestSchema.getProperties();
  }

  public get<T extends keyof RestSchema>(key: T): RestSchema[T] {
    return this.config[key];
  }
}
