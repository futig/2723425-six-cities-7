import { memo } from 'react';
import { Link } from 'react-router-dom';

import type { OfferPreview } from '../../types/types';
import {
  AppRoute,
  CARD_IMAGE_HEIGHT,
  CARD_IMAGE_MINI_HEIGHT,
  CARD_IMAGE_MINI_WIDTH,
  CARD_IMAGE_WIDTH,
  MIN_OFFER_RATING,
} from '../../const';
import { capitalize, getAssetUrl, getStarsWidth } from '../../utils';
import Bookmark from '../bookmark/bookmark';

type CardProps = OfferPreview & {
  onMouseEnter?: (id: string) => void;
  onMouseLeave?: () => void;
  isMini?: boolean;
  classPrefix?: string;
};

const Card = ({
  id,
  price,
  rating,
  title,
  isPremium,
  isFavorite,
  previewImage,
  type,
  isMini = false,
  classPrefix = 'cities',
  onMouseEnter = () => void 0,
  onMouseLeave = () => void 0,
}: CardProps): JSX.Element => {
  const handleMouseEnter = () => {
    onMouseEnter(id);
  };

  return (
    <article
      className={`${classPrefix}__card place-card`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={`${classPrefix}__image-wrapper place-card__image-wrapper`}>
        <Link to={`${AppRoute.Property}/${id}`}>
          <img
            className="place-card__image"
            src={getAssetUrl(previewImage)}
            width={isMini ? CARD_IMAGE_MINI_WIDTH : CARD_IMAGE_WIDTH}
            height={isMini ? CARD_IMAGE_MINI_HEIGHT : CARD_IMAGE_HEIGHT}
            alt={title}
          />
        </Link>
      </div>
      <div className="place-card__info">
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <Bookmark id={id} isActive={isFavorite} />
        </div>
        {rating > MIN_OFFER_RATING ? (
          <div className="place-card__rating rating">
            <div className="place-card__stars rating__stars">
              <span
                style={{
                  width: getStarsWidth(rating),
                }}
              >
              </span>
              <span className="visually-hidden">Rating</span>
            </div>
          </div>
        ) : (
          <div className="place-card__rating">
            <span>No reviews yet</span>
          </div>
        )}
        <h2 className="place-card__name">
          <Link to={`${AppRoute.Property}/${id}`}>{title}</Link>
        </h2>
        <p className="place-card__type">{capitalize(type)}</p>
      </div>
    </article>
  );
};

export default memo(Card);
