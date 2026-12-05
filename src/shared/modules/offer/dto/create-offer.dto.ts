import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsDefined,
  IsIn,
  IsInt,
  IsString,
  IsUrl,
  Length,
  Matches,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Cities, City, Good, Goods, Location, OfferType, OfferTypes } from '../../../types/index.js';
import { LocationDto } from './location.dto.js';

export class CreateOfferDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @Length(10, 100)
  @Matches(/\S/)
  public title!: string;

  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @Length(20, 1024)
  @Matches(/\S/)
  public description!: string;

  @IsIn([...Cities])
  public city!: City;

  // eslint-disable-next-line camelcase
  @IsUrl({ require_tld: false })
  public previewImage!: string;

  @IsArray()
  @ArrayMinSize(6)
  @ArrayMaxSize(6)
  // eslint-disable-next-line camelcase
  @IsUrl({ require_tld: false }, { each: true })
  public images!: string[];

  @IsBoolean()
  public isPremium!: boolean;

  @IsIn([...OfferTypes])
  public type!: OfferType;

  @IsInt()
  @Min(1)
  @Max(8)
  public bedrooms!: number;

  @IsInt()
  @Min(1)
  @Max(10)
  public maxAdults!: number;

  @IsInt()
  @Min(100)
  @Max(100000)
  public price!: number;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsIn([...Goods], { each: true })
  public goods!: Good[];

  @IsDefined()
  @ValidateNested()
  @Type(() => LocationDto)
  public location!: Location;
}
