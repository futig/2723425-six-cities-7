import type { CityName, Type } from '../../types/types';
import { CITIES, GOODS, OFFER_IMAGES_COUNT, TYPES } from '../../const';
import { capitalize } from '../../utils';

export enum FormFieldName {
  Title = 'title',
  Description = 'description',
  IsPremium = 'isPremium',
  Bedrooms = 'bedrooms',
  MaxAdults = 'maxAdults',
  Price = 'price',
  Good = 'good-',
}

export const IMAGE_KEYS = Array.from(
  { length: OFFER_IMAGES_COUNT },
  (_, index) => `image-${index}`,
);

export const TYPE_OPTIONS: Array<{ value: Type; label: string }> = TYPES.map((type) => ({
  value: type,
  label: capitalize(type),
}));

export const CITY_OPTIONS: Array<{ value: CityName; label: string }> = CITIES.map((city) => ({
  value: city,
  label: city,
}));

export const getGoods = (formData: FormData): string[] =>
  GOODS.filter((good) => formData.get(`${FormFieldName.Good}${good}`) !== null);
