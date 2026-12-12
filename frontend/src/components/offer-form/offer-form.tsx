import { FormEvent, useCallback, useState } from 'react';
import Select from 'react-select';
import { toast } from 'react-toastify';

import { CityName, NewOffer, Type } from '../../types/types';

import LocationPicker from '../location-picker/location-picker';
import { CITIES, CityLocation, GOODS, TYPES } from '../../const';
import { capitalize, getAssetUrl } from '../../utils';
import './offer-form.css';

enum FormFieldName {
  title = 'title',
  description = 'description',
  cityName = 'cityName',
  isPremium = 'isPremium',
  type = 'type',
  bedrooms = 'bedrooms',
  maxAdults = 'maxAdults',
  price = 'price',
  good = 'good-',
}

const IMAGES_COUNT = 6;
const IMAGE_KEYS = Array.from({ length: IMAGES_COUNT }, (_, index) => `image-${index}`);

const TYPE_OPTIONS: Array<{ value: Type; label: string }> = TYPES.map((type) => ({
  value: type,
  label: capitalize(type),
}));

const CITY_OPTIONS: Array<{ value: CityName; label: string }> = CITIES.map((city) => ({
  value: city,
  label: city,
}));

const getGoods = (formData: FormData): string[] =>
  GOODS.filter((good) => formData.get(`${FormFieldName.good}${good}`) !== null);

type OfferFormProps = {
  offer: NewOffer;
  onSubmit: (offerData: NewOffer) => Promise<void>;
};

const OfferForm = ({
  offer,
  onSubmit,
}: OfferFormProps): JSX.Element => {
  const {
    title,
    description,
    city,
    previewImage,
    isPremium,
    type,
    bedrooms,
    maxAdults,
    price,
    goods: chosenGoods,
    location,
  } = offer;
  const [chosenLocation, setChosenLocation] = useState(location);
  const [chosenCity, setChosenCity] = useState<CityName>(city);
  const [chosenType, setChosenType] = useState<Type>(type);
  const [previewImageUrl, setPreviewImageUrl] = useState(() => getAssetUrl(previewImage));
  const [imageUrls, setImageUrls] = useState<string[]>(() => {
    const currentImages = offer.images.map(getAssetUrl);

    return Array.from(
      { length: IMAGES_COUNT },
      (_, index) => currentImages[index] ?? ''
    );
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageUrlChange = (index: number, value: string) => {
    setImageUrls((currentImages) =>
      currentImages.map((imageUrl, imageIndex) => imageIndex === index ? value : imageUrl)
    );
  };

  const handleCityChange = (value: CityName) => {
    setChosenCity(value);
    setChosenLocation(CityLocation[value]);
  };

  const handleLocationChange = useCallback(
    ({ lat, lng }: { lat: number; lng: number }) => {
      setChosenLocation({ latitude: lat, longitude: lng });
    },
    []
  );

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) {
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const goods = getGoods(formData);
    const normalizedPreviewImage = previewImageUrl.trim();
    const normalizedImages = imageUrls.map((imageUrl) => imageUrl.trim());

    if (!goods.length) {
      toast.warn('Choose at least one available option.');
      return;
    }

    if (!normalizedPreviewImage) {
      toast.warn('Fill in the preview image link.');
      return;
    }

    if (normalizedImages.some((imageUrl) => !imageUrl)) {
      toast.warn(`Fill in all ${IMAGES_COUNT} apartment image links.`);
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        title: String(formData.get(FormFieldName.title)).trim(),
        description: String(formData.get(FormFieldName.description)).trim(),
        city: chosenCity,
        previewImage: getAssetUrl(normalizedPreviewImage),
        images: normalizedImages.map(getAssetUrl),
        isPremium: formData.get(FormFieldName.isPremium) !== null,
        type: chosenType,
        bedrooms: Number(formData.get(FormFieldName.bedrooms)),
        maxAdults: Number(formData.get(FormFieldName.maxAdults)),
        price: Number(formData.get(FormFieldName.price)),
        goods,
        location: chosenLocation,
      });
    } catch {
      // The API error is already shown by the response interceptor.
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedType = TYPE_OPTIONS.find((option) => option.value === chosenType) ?? null;
  const selectedCity = CITY_OPTIONS.find((option) => option.value === chosenCity) ?? null;
  const previewImageSrc = previewImageUrl.trim() ? getAssetUrl(previewImageUrl) : '';

  return (
    <form
      className="form offer-form"
      action="#"
      method="post"
      onSubmit={handleFormSubmit}
    >
      <fieldset className="title-fieldset">
        <div className="form__input-wrapper">
          <label htmlFor="title" className="title-fieldset__label">
            Title
          </label>
          <input
            className="form__input title-fieldset__text-input"
            placeholder="Title"
            name={FormFieldName.title}
            id="title"
            required
            minLength={10}
            maxLength={100}
            defaultValue={title}
          />
        </div>
        <div className="title-fieldset__checkbox-wrapper">
          <input
            className="form__input"
            type="checkbox"
            name={FormFieldName.isPremium}
            id="isPremium"
            defaultChecked={isPremium}
          />
          <label htmlFor="isPremium" className="title-fieldset__checkbox-label">
            Premium
          </label>
        </div>
      </fieldset>
      <div className="form__input-wrapper">
        <label htmlFor="description" className="offer-form__label">
          Description
        </label>
        <textarea
          className="form__input offer-form__textarea"
          placeholder="Description"
          name={FormFieldName.description}
          id="description"
          required
          minLength={20}
          maxLength={1024}
          defaultValue={description}
        />
      </div>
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
          onChange={(e) => setPreviewImageUrl(e.target.value)}
        />
        {previewImageSrc && (
          <img
            className="offer-form__preview-image"
            src={previewImageSrc}
            alt="Offer preview"
          />
        )}
      </div>
      <fieldset className="offer-form__images-fieldset">
        <legend className="offer-form__label">
          Apartment photos
        </legend>
        <p className="offer-form__hint">
          Fill in {IMAGES_COUNT} image links. The link must point to a JPG or PNG image.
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
                  onChange={(e) => handleImageUrlChange(index, e.target.value)}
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
                setChosenType(option.value);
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
            placeholder="100"
            name={FormFieldName.price}
            id="price"
            required
            min={100}
            max={100000}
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
            placeholder="1"
            name={FormFieldName.bedrooms}
            id="bedrooms"
            required
            min={1}
            max={8}
            step={1}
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
            placeholder="1"
            name={FormFieldName.maxAdults}
            id="maxAdults"
            required
            min={1}
            max={10}
            step={1}
            defaultValue={maxAdults}
          />
        </div>
      </fieldset>
      <fieldset className="goods-list">
        <h2 className="goods-list__title">Goods</h2>
        <ul className="goods-list__list">
          {GOODS.map((good) => (
            <li key={good} className="goods-list__item">
              <input
                type="checkbox"
                id={good}
                name={`${FormFieldName.good}${good}`}
                defaultChecked={chosenGoods.includes(good)}
              />
              <label className="goods-list__label" htmlFor={good}>
                {good}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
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
              handleCityChange(option.value);
            }
          }}
        />
      </div>
      <LocationPicker
        city={{ name: chosenCity, location: CityLocation[chosenCity] }}
        onChange={handleLocationChange}
        location={chosenLocation}
      />
      <button className="form__submit button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
};

export default OfferForm;
