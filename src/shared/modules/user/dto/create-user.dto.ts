import { Transform } from 'class-transformer';
import { IsEmail, IsIn, IsOptional, IsString, Length, Matches } from 'class-validator';
import { UserType, UserTypes } from '../../../types/index.js';

export class CreateUserDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @Length(1, 15)
  @Matches(/\S/)
  public name!: string;

  @IsEmail()
  public email!: string;

  @IsOptional()
  @IsString()
  @Matches(/\.(jpe?g|png)$/i)
  public avatarPath?: string;

  @IsString()
  @Length(6, 12)
  public password!: string;

  @IsIn([...UserTypes])
  public type!: UserType;
}
