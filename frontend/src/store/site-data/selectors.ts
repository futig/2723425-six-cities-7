import { createSelector } from '@reduxjs/toolkit';

import type { State } from '../../types/state';
import type { OfferPreview, Comment } from '../../types/types';
import { comparators, MAX_COMMENTS, StoreSlice, SubmitStatus } from '../../const';
import { getCity, getSorting } from '../site-process/selectors';

export const getIsOffersLoading = (state: State): boolean => state[StoreSlice.SiteData].isOffersLoading;
export const getOffers = (state: State): OfferPreview[] => state[StoreSlice.SiteData].offers;

export const getIsFavoriteOffersLoading = (state: State): boolean => state[StoreSlice.SiteData].isFavoriteOffersLoading;
export const getFavoriteOffers = (state: State): OfferPreview[] => state[StoreSlice.SiteData].favoriteOffers;

export const getIsOfferLoading = (state: State): boolean => state[StoreSlice.SiteData].isOfferLoading;
export const getOffer = (state: State) => state[StoreSlice.SiteData].offer;

export const getPremiumOffers = (state: State): OfferPreview[] => state[StoreSlice.SiteData].premiumOffers;
export const getComments = (state: State): Comment[] => state[StoreSlice.SiteData].comments;
export const getCommentStatus = (state: State): SubmitStatus => state[StoreSlice.SiteData].commentStatus;

export const selectOffers = createSelector(
  [getOffers, getCity, getSorting],
  (offers, city, sorting) => offers.filter((offer) => offer.city === city.name).sort(comparators[sorting])
);

export const selectComments = createSelector(
  [getComments],
  (comments) => [...comments].sort((a, b) => new Date(b.postDate).getTime() - new Date(a.postDate).getTime()).slice(0, MAX_COMMENTS)
);
