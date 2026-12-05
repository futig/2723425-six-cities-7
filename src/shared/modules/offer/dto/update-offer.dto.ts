import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  ValidateIf,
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

export class UpdateOfferDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(10, 100)
  @Matches(/\S/)
  public title?: string;

  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(20, 1024)
  @Matches(/\S/)
  public description?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn([...Cities])
  public city?: City;

  @ValidateIf((_, value) => value !== undefined)
  // eslint-disable-next-line camelcase
  @IsUrl({ require_tld: false })
  public previewImage?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsArray()
  @ArrayMinSize(6)
  @ArrayMaxSize(6)
  // eslint-disable-next-line camelcase
  @IsUrl({ require_tld: false }, { each: true })
  public images?: string[];

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  public isPremium?: boolean;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn([...OfferTypes])
  public type?: OfferType;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(8)
  public bedrooms?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(10)
  public maxAdults?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(100)
  @Max(100000)
  public price?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsIn([...Goods], { each: true })
  public goods?: Good[];

  @ValidateIf((_, value) => value !== undefined)
  @ValidateNested()
  @Type(() => LocationDto)
  public location?: Location;
}
