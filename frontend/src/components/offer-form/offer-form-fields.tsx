import Select from 'react-select';

import type { CityName, Location, Type } from '../../types/types';
import {
  cityLocations,
  GOODS,
  OFFER_ADULTS_MAX,
  OFFER_ADULTS_MIN,
  OFFER_BEDROOMS_MAX,
  OFFER_BEDROOMS_MIN,
  OFFER_DESCRIPTION_MAX_LENGTH,
  OFFER_DESCRIPTION_MIN_LENGTH,
  OFFER_IMAGES_COUNT,
  OFFER_PRICE_MAX,
  OFFER_PRICE_MIN,
  OFFER_TITLE_MAX_LENGTH,
  OFFER_TITLE_MIN_LENGTH,
  NUMBER_INPUT_STEP,
} from '../../const';
import { getAssetUrl } from '../../utils';
import LocationPicker from '../location-picker/location-picker';
import { CITY_OPTIONS, FormFieldName, IMAGE_KEYS, TYPE_OPTIONS } from './offer-form.constants';

type OfferTitleFieldsProps = {
  title: string;
  isPremium: boolean;
};

export const OfferTitleFields = ({ title, isPremium }: OfferTitleFieldsProps): JSX.Element => (
  <fieldset className="title-fieldset">
    <div className="form__input-wrapper">
      <label htmlFor="title" className="title-fieldset__label">
        Title
      </label>
      <input
        className="form__input title-fieldset__text-input"
        placeholder="Title"
        name={FormFieldName.Title}
        id="title"
        required
        minLength={OFFER_TITLE_MIN_LENGTH}
        maxLength={OFFER_TITLE_MAX_LENGTH}
        defaultValue={title}
      />
    </div>
    <div className="title-fieldset__checkbox-wrapper">
      <input
        className="form__input"
        type="checkbox"
        name={FormFieldName.IsPremium}
        id="isPremium"
        defaultChecked={isPremium}
      />
      <label htmlFor="isPremium" className="title-fieldset__checkbox-label">
        Premium
      </label>
    </div>
  </fieldset>
);

type OfferDescriptionFieldProps = {
  description: string;
};

export const OfferDescriptionField = ({ description }: OfferDescriptionFieldProps): JSX.Element => (
  <div className="form__input-wrapper">
    <label htmlFor="description" className="offer-form__label">
      Description
    </label>
    <textarea
      className="form__input offer-form__textarea"
      placeholder="Description"
      name={FormFieldName.Description}
      id="description"
      required
      minLength={OFFER_DESCRIPTION_MIN_LENGTH}
      maxLength={OFFER_DESCRIPTION_MAX_LENGTH}
      defaultValue={description}
    />
  </div>
);

type OfferPreviewFieldProps = {
  previewImageUrl: string;
  previewImageSrc: string;
  onChange: (value: string) => void;
};

export const OfferPreviewField = ({
  previewImageUrl,
  previewImageSrc,
  onChange,
}: OfferPreviewFieldProps): JSX.Element => (
  <div className="form__input-wrapper">
    <label htmlFor="previewImage" className="offer-form__label">
      Preview image link
    </label>
    <input
      className="form__input offer-form__text-input"
      type="url"
      placeholder="https://example.com/preview.jpg"
      name="previewImage"
      id="previewImage"
      required
      value={previewImageUrl}
      onChange={(e) => onChange(e.target.value)}
    />
    {previewImageSrc && (
      <img
        className="offer-form__preview-image"
        src={previewImageSrc}
        alt="Offer preview"
      />
    )}
  </div>
);

type OfferImagesFieldProps = {
  imageUrls: string[];
  onChange: (index: number, value: string) => void;
};

export const OfferImagesField = ({ imageUrls, onChange }: OfferImagesFieldProps): JSX.Element => (
  <fieldset className="offer-form__images-fieldset">
    <legend className="offer-form__label">
      Apartment photos
    </legend>
    <p className="offer-form__hint">
      Fill in {OFFER_IMAGES_COUNT} image links. The link must point to a JPG or PNG image.
    </p>
    <div className="offer-form__images-list">
      {IMAGE_KEYS.map((imageKey, index) => {
        const imageUrl = imageUrls[index];

        return (
          <div className="offer-form__image-field" key={imageKey}>
            <label className="offer-form__image-label" htmlFor={imageKey}>
              Photo {index + 1}
            </label>
            <input
              className="form__input offer-form__text-input"
              type="url"
              placeholder="https://example.com/photo.jpg"
              id={imageKey}
              required
              value={imageUrl}
              onChange={(e) => onChange(index, e.target.value)}
            />
            {imageUrl.trim() && (
              <img
                className="offer-form__image"
                src={getAssetUrl(imageUrl)}
                alt={`Apartment ${index + 1}`}
              />
            )}
          </div>
        );
      })}
    </div>
  </fieldset>
);

type OfferParametersFieldProps = {
  selectedType: { value: Type; label: string } | null;
  onTypeChange: (type: Type) => void;
  isSubmitting: boolean;
  price: number;
  bedrooms: number;
  maxAdults: number;
};

export const OfferParametersField = ({
  selectedType,
  onTypeChange,
  isSubmitting,
  price,
  bedrooms,
  maxAdults,
}: OfferParametersFieldProps): JSX.Element => (
  <fieldset className="type-fieldset">
    <div className="form__input-wrapper">
      <label htmlFor="type" className="type-fieldset__label">
        Type
      </label>
      <Select
        className="type-fieldset__select"
        classNamePrefix="react-select"
        inputId="type"
        value={selectedType}
        options={TYPE_OPTIONS}
        isDisabled={isSubmitting}
        onChange={(option) => {
          if (option) {
            onTypeChange(option.value);
          }
        }}
      />
    </div>
    <div className="form__input-wrapper">
      <label htmlFor="price" className="type-fieldset__label">
        Price
      </label>
      <input
        className="form__input type-fieldset__number-input"
        type="number"
        placeholder={String(OFFER_PRICE_MIN)}
        name={FormFieldName.Price}
        id="price"
        required
        min={OFFER_PRICE_MIN}
        max={OFFER_PRICE_MAX}
        defaultValue={price}
      />
    </div>
    <div className="form__input-wrapper">
      <label htmlFor="bedrooms" className="type-fieldset__label">
        Bedrooms
      </label>
      <input
        className="form__input type-fieldset__number-input"
        type="number"
        placeholder={String(OFFER_BEDROOMS_MIN)}
        name={FormFieldName.Bedrooms}
        id="bedrooms"
        required
        min={OFFER_BEDROOMS_MIN}
        max={OFFER_BEDROOMS_MAX}
        step={NUMBER_INPUT_STEP}
        defaultValue={bedrooms}
      />
    </div>
    <div className="form__input-wrapper">
      <label htmlFor="maxAdults" className="type-fieldset__label">
        Max adults
      </label>
      <input
        className="form__input type-fieldset__number-input"
        type="number"
        placeholder={String(OFFER_ADULTS_MIN)}
        name={FormFieldName.MaxAdults}
        id="maxAdults"
        required
        min={OFFER_ADULTS_MIN}
        max={OFFER_ADULTS_MAX}
        step={NUMBER_INPUT_STEP}
        defaultValue={maxAdults}
      />
    </div>
  </fieldset>
);

type OfferGoodsFieldProps = {
  chosenGoods: string[];
};

export const OfferGoodsField = ({ chosenGoods }: OfferGoodsFieldProps): JSX.Element => (
  <fieldset className="goods-list">
    <h2 className="goods-list__title">Goods</h2>
    <ul className="goods-list__list">
      {GOODS.map((good) => (
        <li key={good} className="goods-list__item">
          <input
            type="checkbox"
            id={good}
            name={`${FormFieldName.Good}${good}`}
            defaultChecked={chosenGoods.includes(good)}
          />
          <label className="goods-list__label" htmlFor={good}>
            {good}
          </label>
        </li>
      ))}
    </ul>
  </fieldset>
);

type OfferLocationFieldProps = {
  chosenCity: CityName;
  selectedCity: { value: CityName; label: string } | null;
  onCityChange: (city: CityName) => void;
  chosenLocation: Location;
  onLocationChange: (coordinates: { lat: number; lng: number }) => void;
  isSubmitting: boolean;
};

export const OfferLocationField = ({
  chosenCity,
  selectedCity,
  onCityChange,
  chosenLocation,
  onLocationChange,
  isSubmitting,
}: OfferLocationFieldProps): JSX.Element => (
  <>
    <div className="form__input-wrapper location-picker">
      <label htmlFor="cityName" className="location-picker__label">
        Location
      </label>
      <Select
        className="location-picker__select"
        classNamePrefix="react-select"
        inputId="cityName"
        value={selectedCity}
        options={CITY_OPTIONS}
        isDisabled={isSubmitting}
        onChange={(option) => {
          if (option) {
            onCityChange(option.value);
          }
        }}
      />
    </div>
    <LocationPicker
      city={{ name: chosenCity, location: cityLocations[chosenCity] }}
      onChange={onLocationChange}
      location={chosenLocation}
    />
  </>
);
