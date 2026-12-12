import { CITIES, cityLocations, OFFER_ADULTS_MIN, OFFER_BEDROOMS_MIN, OFFER_PRICE_MIN, TYPES } from '../../const';
import { NewOffer } from '../../types/types';
import OfferForm from '../../components/offer-form/offer-form';
import { useAppDispatch } from '../../hooks';
import { postOffer } from '../../store/action';

const EMPTY_OFFER: NewOffer = {
  title: '',
  description: '',
  city: CITIES[0],
  previewImage: '',
  images: [],
  isPremium: false,
  type: TYPES[0],
  bedrooms: OFFER_BEDROOMS_MIN,
  maxAdults: OFFER_ADULTS_MIN,
  price: OFFER_PRICE_MIN,
  goods: [],
  location: cityLocations[CITIES[0]],
};

const AddOffer = (): JSX.Element | null => {
  const dispatch = useAppDispatch();

  const handleFormSubmit = async (offerData: NewOffer) => {
    await dispatch(postOffer(offerData)).unwrap();
  };

  return (
    <main className="page__main">
      <div className="container">
        <section>
          <h1>Add new offer</h1>
          <OfferForm offer={EMPTY_OFFER} onSubmit={handleFormSubmit} />
        </section>
      </div>
    </main>
  );};

export default AddOffer;
