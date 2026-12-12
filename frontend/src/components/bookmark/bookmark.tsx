import { useNavigate } from 'react-router-dom';

import { OfferPreview } from '../../types/types';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { postFavorite } from '../../store/action';
import { getIsAuthorized } from '../../store/user-process/selectors';
import {
  AppRoute,
  BOOKMARK_ICON_HEIGHT,
  BOOKMARK_ICON_WIDTH,
  BOOKMARK_PROPERTY_ICON_HEIGHT,
  BOOKMARK_PROPERTY_ICON_WIDTH,
} from '../../const';

type BookmarkProps = {
    id: OfferPreview['id'];
    isActive: boolean;
    place?: 'place-card' | 'property'
}

const Bookmark = ({ id, isActive, place = 'place-card' }: BookmarkProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isAuthorized = useAppSelector(getIsAuthorized);

  const handleButtonClick = () => {
    if (!isAuthorized) {
      navigate(AppRoute.Login);
      return;
    }

    dispatch(postFavorite({
      id,
      isFavorite: !isActive
    }));
  };

  return (
    <button
      onClick={handleButtonClick}
      className={`${place}__bookmark-button button${(isActive && isAuthorized) ? ` ${place}__bookmark-button--active` : ''
      }`}
      type="button"
    >
      <svg
        className="place-card__bookmark-icon"
        width={place === 'property' ? BOOKMARK_PROPERTY_ICON_WIDTH : BOOKMARK_ICON_WIDTH}
        height={place === 'property' ? BOOKMARK_PROPERTY_ICON_HEIGHT : BOOKMARK_ICON_HEIGHT}
      >
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">{(isActive && isAuthorized) ? 'From' : 'To'} bookmarks</span>
    </button>
  );
};

export default Bookmark;
