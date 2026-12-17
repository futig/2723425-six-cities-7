import { FormEvent, useCallback, useState } from 'react';
import { toast } from 'react-toastify';

import type { CityName, NewOffer, Type } from '../../types/types';
import { cityLocations, OFFER_IMAGES_COUNT } from '../../const';
import { getAssetUrl } from '../../utils';
import { CITY_OPTIONS, FormFieldName, getGoods, TYPE_OPTIONS } from './offer-form.constants';
import {
  OfferDescriptionField,
  OfferGoodsField,
  OfferImagesField,
  OfferLocationField,
  OfferParametersField,
  OfferPreviewField,
  OfferTitleFields,
} from './offer-form-fields';
import './offer-form.css';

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
      { length: OFFER_IMAGES_COUNT },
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
    setChosenLocation(cityLocations[value]);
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
      toast.warn(`Fill in all ${OFFER_IMAGES_COUNT} apartment image links.`);
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        title: String(formData.get(FormFieldName.Title)).trim(),
        description: String(formData.get(FormFieldName.Description)).trim(),
        city: chosenCity,
        previewImage: getAssetUrl(normalizedPreviewImage),
        images: normalizedImages.map(getAssetUrl),
        isPremium: formData.get(FormFieldName.IsPremium) !== null,
        type: chosenType,
        bedrooms: Number(formData.get(FormFieldName.Bedrooms)),
        maxAdults: Number(formData.get(FormFieldName.MaxAdults)),
        price: Number(formData.get(FormFieldName.Price)),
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
      <OfferTitleFields title={title} isPremium={isPremium} />
      <OfferDescriptionField description={description} />
      <OfferPreviewField
        previewImageUrl={previewImageUrl}
        previewImageSrc={previewImageSrc}
        onChange={setPreviewImageUrl}
      />
      <OfferImagesField imageUrls={imageUrls} onChange={handleImageUrlChange} />
      <OfferParametersField
        selectedType={selectedType}
        onTypeChange={setChosenType}
        isSubmitting={isSubmitting}
        price={price}
        bedrooms={bedrooms}
        maxAdults={maxAdults}
      />
      <OfferGoodsField chosenGoods={chosenGoods} />
      <OfferLocationField
        chosenCity={chosenCity}
        selectedCity={selectedCity}
        onCityChange={handleCityChange}
        chosenLocation={chosenLocation}
        onLocationChange={handleLocationChange}
        isSubmitting={isSubmitting}
      />
      <button className="form__submit button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
};

export default OfferForm;
