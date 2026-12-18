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

export class CreateOfferDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @Length(MIN_OFFER_TITLE_LENGTH, MAX_OFFER_TITLE_LENGTH)
  @Matches(/\S/)
  public title!: string;

  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @Length(MIN_OFFER_DESCRIPTION_LENGTH, MAX_OFFER_DESCRIPTION_LENGTH)
  @Matches(/\S/)
  public description!: string;

  @IsIn([...Cities])
  public city!: City;

  // eslint-disable-next-line camelcase
  @IsUrl({ require_tld: false, require_protocol: true })
  public previewImage!: string;

  @IsArray()
  @ArrayMinSize(OFFER_IMAGES_COUNT)
  @ArrayMaxSize(OFFER_IMAGES_COUNT)
  // eslint-disable-next-line camelcase
  @IsUrl({ require_tld: false, require_protocol: true }, { each: true })
  public images!: string[];

  @IsBoolean()
  public isPremium!: boolean;

  @IsIn([...OfferTypes])
  public type!: OfferType;

  @IsInt()
  @Min(MIN_OFFER_BEDROOMS)
  @Max(MAX_OFFER_BEDROOMS)
  public bedrooms!: number;

  @IsInt()
  @Min(MIN_OFFER_ADULTS)
  @Max(MAX_OFFER_ADULTS)
  public maxAdults!: number;

  @IsInt()
  @Min(MIN_OFFER_PRICE)
  @Max(MAX_OFFER_PRICE)
  public price!: number;

  @IsArray()
  @ArrayMinSize(MIN_OFFER_GOODS)
  @ArrayUnique()
  @IsIn([...Goods], { each: true })
  public goods!: Good[];

  @IsDefined()
  @ValidateNested()
  @Type(() => LocationDto)
  public location!: Location;
}
