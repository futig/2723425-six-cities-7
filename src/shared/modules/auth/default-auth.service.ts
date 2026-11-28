import { inject, injectable } from 'inversify';
import { DocumentType } from '@typegoose/typegoose';
import { createSecretKey } from 'node:crypto';
import { SignJWT } from 'jose';
import { StatusCodes } from 'http-status-codes';
import { AuthService } from './auth-service.interface.js';
import { JWT_ALGORITHM, JWT_EXPIRES_IN } from './auth.constant.js';
import { TokenPayload } from './types/token-payload.type.js';
import { Component } from '../../types/index.js';
import { Config, RestSchema } from '../../libs/config/index.js';
import { Logger } from '../../libs/logger/index.js';
import { HttpError } from '../../libs/rest/index.js';
import { LoginUserDto, UserEntity, UserService } from '../user/index.js';

@injectable()
export class DefaultAuthService implements AuthService {
  constructor(
    @inject(Component.Logger) private readonly logger: Logger,
    @inject(Component.Config) private readonly config: Config<RestSchema>,
    @inject(Component.UserService) private readonly userService: UserService,
  ) {}

  public async authenticate(user: DocumentType<UserEntity>): Promise<string> {
    const payload: TokenPayload = {
      id: user.id,
      email: user.email,
    };
    const secretKey = createSecretKey(this.config.get('JWT_SECRET'), 'utf-8');

    this.logger.info(`Create token for ${user.email}`);
    return new SignJWT(payload)
      .setProtectedHeader({ alg: JWT_ALGORITHM })
      .setIssuedAt()
      .setExpirationTime(JWT_EXPIRES_IN)
      .sign(secretKey);
  }

  public async verify(dto: LoginUserDto): Promise<DocumentType<UserEntity>> {
    const user = await this.userService.findByEmail(dto.email);

    if (!user || !user.verifyPassword(dto.password, this.config.get('SALT'))) {
      this.logger.warn(`Failed login attempt for ${dto.email}`);
      throw new HttpError(
        StatusCodes.UNAUTHORIZED,
        'Invalid email or password.',
        'AuthService',
      );
    }

    return user;
  }
}
