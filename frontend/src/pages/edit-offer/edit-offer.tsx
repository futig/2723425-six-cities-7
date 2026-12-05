import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

import Spinner from '../../components/spinner/spinner';
import OfferForm from '../../components/offer-form/offer-form';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { editOffer, fetchOffer } from '../../store/action';
import { getIsOfferLoading, getOffer } from '../../store/site-data/selectors';
import { NewOffer } from '../../types/types';

const EditOffer = (): JSX.Element | null => {
  const params = useParams();
  const dispatch = useAppDispatch();
  const isOfferLoading = useAppSelector(getIsOfferLoading);
  const offer = useAppSelector(getOffer);

  useEffect(() => {
    const { id } = params;
    if (id) {
      dispatch(fetchOffer(id));
    }
  }, [params, dispatch]);

  if (isOfferLoading) {
    return <Spinner />;
  }

  if (!offer) {
    return null;
  }

  const formOffer: NewOffer = {
    title: offer.title,
    description: offer.description,
    city: offer.city,
    previewImage: offer.previewImage,
    images: offer.images,
    isPremium: offer.isPremium,
    type: offer.type,
    bedrooms: offer.bedrooms,
    maxAdults: offer.maxAdults,
    price: offer.price,
    goods: offer.goods,
    location: offer.location,
  };

  const handleFormSubmit = async (offerData: NewOffer) => {
    await dispatch(editOffer({ id: offer.id, ...offerData })).unwrap();
  };

  return (
    <main className="page__main">
      <div className="container">
        <section>
          <h1>Edit offer</h1>
          <OfferForm key={offer.id} offer={formOffer} onSubmit={handleFormSubmit} />
        </section>
      </div>
    </main>
  );
};

export default EditOffer;
