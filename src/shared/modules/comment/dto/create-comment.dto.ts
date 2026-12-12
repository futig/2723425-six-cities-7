import { Transform } from 'class-transformer';
import { IsInt, IsString, Length, Matches, Max, Min } from 'class-validator';
import {
  MAX_COMMENT_RATING,
  MAX_COMMENT_TEXT_LENGTH,
  MIN_COMMENT_RATING,
  MIN_COMMENT_TEXT_LENGTH,
} from '../comment.constant.js';

export class CreateCommentDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @Length(MIN_COMMENT_TEXT_LENGTH, MAX_COMMENT_TEXT_LENGTH)
  @Matches(/\S/)
  public text!: string;

  @IsInt()
  @Min(MIN_COMMENT_RATING)
  @Max(MAX_COMMENT_RATING)
  public rating!: number;
}
