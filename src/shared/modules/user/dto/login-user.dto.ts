import { IsEmail, IsString, Length } from 'class-validator';
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from '../user.constant.js';

export class LoginUserDto {
  @IsEmail()
  public email!: string;

  @IsString()
  @Length(MIN_PASSWORD_LENGTH, MAX_PASSWORD_LENGTH)
  public password!: string;
}
