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
import {
  MAX_OFFER_ADULTS,
  MAX_OFFER_BEDROOMS,
  MAX_OFFER_DESCRIPTION_LENGTH,
  MAX_OFFER_PRICE,
  MAX_OFFER_TITLE_LENGTH,
  MIN_OFFER_ADULTS,
  MIN_OFFER_BEDROOMS,
  MIN_OFFER_DESCRIPTION_LENGTH,
  MIN_OFFER_GOODS,
  MIN_OFFER_PRICE,
  MIN_OFFER_TITLE_LENGTH,
  OFFER_IMAGES_COUNT,
} from '../offer.constant.js';
import { LocationDto } from './location.dto.js';

export class UpdateOfferDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(MIN_OFFER_TITLE_LENGTH, MAX_OFFER_TITLE_LENGTH)
  @Matches(/\S/)
  public title?: string;

  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Length(MIN_OFFER_DESCRIPTION_LENGTH, MAX_OFFER_DESCRIPTION_LENGTH)
  @Matches(/\S/)
  public description?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn([...Cities])
  public city?: City;

  @ValidateIf((_, value) => value !== undefined)
  // eslint-disable-next-line camelcase
  @IsUrl({ require_tld: false, require_protocol: true })
  public previewImage?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsArray()
  @ArrayMinSize(OFFER_IMAGES_COUNT)
  @ArrayMaxSize(OFFER_IMAGES_COUNT)
  // eslint-disable-next-line camelcase
  @IsUrl({ require_tld: false, require_protocol: true }, { each: true })
  public images?: string[];

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  public isPremium?: boolean;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn([...OfferTypes])
  public type?: OfferType;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(MIN_OFFER_BEDROOMS)
  @Max(MAX_OFFER_BEDROOMS)
  public bedrooms?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(MIN_OFFER_ADULTS)
  @Max(MAX_OFFER_ADULTS)
  public maxAdults?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(MIN_OFFER_PRICE)
  @Max(MAX_OFFER_PRICE)
  public price?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsArray()
  @ArrayMinSize(MIN_OFFER_GOODS)
  @ArrayUnique()
  @IsIn([...Goods], { each: true })
  public goods?: Good[];

  @ValidateIf((_, value) => value !== undefined)
  @ValidateNested()
  @Type(() => LocationDto)
  public location?: Location;
}
