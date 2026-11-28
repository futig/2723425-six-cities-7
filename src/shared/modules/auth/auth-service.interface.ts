import { DocumentType } from '@typegoose/typegoose';
import { LoginUserDto, UserEntity } from '../user/index.js';

export interface AuthService {
  authenticate(user: DocumentType<UserEntity>): Promise<string>;
  verify(dto: LoginUserDto): Promise<DocumentType<UserEntity>>;
}
