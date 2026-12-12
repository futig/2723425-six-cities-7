import type { Comment } from '../../types/types';

import { formatDate, getAssetUrl, getStarsWidth } from '../../utils';
import { REVIEW_AVATAR_SIZE } from '../../const';

const Review = ({ text, postDate, rating, author }: Comment) => {
  const { name, avatarPath } = author;

  return (
    <li className="reviews__item">
      <div className="reviews__user user">
        <div className="reviews__avatar-wrapper user__avatar-wrapper">
          <img className="reviews__avatar user__avatar" src={getAssetUrl(avatarPath)} width={REVIEW_AVATAR_SIZE} height={REVIEW_AVATAR_SIZE} alt="Reviews avatar" />
        </div>
        <span className="reviews__user-name">
          {name}
        </span>
      </div>
      <div className="reviews__info">
        <div className="reviews__rating rating">
          <div className="reviews__stars rating__stars">
            <span
              style={{
                width: getStarsWidth(rating)
              }}
            />
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <p className="reviews__text">
          {text}
        </p>
        <time className="reviews__time" dateTime={postDate}>{formatDate(postDate)}</time>
      </div>
    </li>
  );
};

export default Review;
