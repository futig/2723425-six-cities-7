import { Link, Outlet, useLocation } from 'react-router-dom';

import { AppRoute, HEADER_AVATAR_SIZE, HEADER_LOGO_HEIGHT, HEADER_LOGO_WIDTH } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getFavoriteOffers } from '../../store/site-data/selectors';
import { getIsAuthorized, getUser } from '../../store/user-process/selectors';
import { logoutUser } from '../../store/action';
import { getAssetUrl } from '../../utils';

const PAGES_WITHOUT_NAVIGATION = [AppRoute.Login, AppRoute.Register];

const getPageClassName = (pathname: string, isFavoritesEmpty: boolean): string => {
  if (pathname === AppRoute.Root) {
    return 'page--gray page--main';
  }

  if (PAGES_WITHOUT_NAVIGATION.includes(pathname as AppRoute)) {
    return 'page--gray page--login';
  }

  if (pathname === AppRoute.Favorites) {
    return isFavoritesEmpty ? 'page--favorites-empty' : '';
  }

  return '';
};

const Header = () => {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const isAuthorized = useAppSelector(getIsAuthorized);
  const user = useAppSelector(getUser);
  const favoriteOffers = useAppSelector(getFavoriteOffers);

  const handleLogoutClick = () => {
    if (isAuthorized) {
      dispatch(logoutUser());
    }
  };

  const pageClassName = getPageClassName(pathname, favoriteOffers.length === 0);

  return (
    <div className={`page ${pageClassName}`.trim()}>
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active" to={AppRoute.Root}>
                <img
                  className="header__logo"
                  src="img/logo.svg"
                  alt="6 cities logo"
                  width={HEADER_LOGO_WIDTH}
                  height={HEADER_LOGO_HEIGHT}
                />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                {isAuthorized && user && (
                  <>
                    <li className="header__nav-item header__nav-item--new">
                      <Link className="header__nav-link header__nav-link--new" to={AppRoute.Add}>
                        <span>+ New offer</span>
                      </Link>
                    </li>
                    <li className="header__nav-item user">
                      <Link
                        className="header__nav-link header__nav-link--profile"
                        to={AppRoute.Favorites}
                      >
                        <div className="header__avatar-wrapper user__avatar-wrapper">
                          {user.avatarPath && (
                            <img
                              className="user__avatar"
                              src={getAssetUrl(user.avatarPath)}
                              alt={user.name}
                              width={HEADER_AVATAR_SIZE}
                              height={HEADER_AVATAR_SIZE}
                            />
                          )}
                        </div>
                        <span className="header__user-name user__name">
                          {user.name}
                        </span>
                        <span className="header__favorite-count">{favoriteOffers.length}</span>
                      </Link>
                    </li>
                  </>)}
                {!PAGES_WITHOUT_NAVIGATION.includes(pathname as AppRoute) && (
                  <>
                    <li className="header__nav-item">
                      <Link className="header__nav-link" to={isAuthorized ? AppRoute.Root : AppRoute.Login} onClick={handleLogoutClick}>
                        <span className="header__signout">{isAuthorized ? 'Sign out' : 'Sign in'}</span>
                      </Link>
                    </li>
                    {!isAuthorized && (
                      <li className="header__nav-item">
                        <Link className="header__nav-link" to={AppRoute.Register}>
                          <span className="header__signout">Sign Up</span>
                        </Link>
                      </li>
                    )}
                  </>)}
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
};

export default Header;
