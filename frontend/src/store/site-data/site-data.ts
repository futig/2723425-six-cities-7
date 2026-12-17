import { createSlice } from '@reduxjs/toolkit';

import type { SiteData } from '../../types/state';
import { OFFER_RATING_PRECISION_FACTOR, StoreSlice, SubmitStatus } from '../../const';
import {
  deleteOffer,
  fetchOffers,
  fetchOffer,
  fetchPremiumOffers,
  fetchComments,
  postComment,
  postFavorite,
  fetchFavoriteOffers,
  logoutUser,
} from '../action';

const INITIAL_STATE: SiteData = {
  offers: [],
  isOffersLoading: false,
  offer: null,
  isOfferLoading: false,
  favoriteOffers: [],
  isFavoriteOffersLoading: false,
  premiumOffers: [],
  comments: [],
  commentStatus: SubmitStatus.Still,
};

export const siteData = createSlice({
  name: StoreSlice.SiteData,
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.isOffersLoading = true;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersLoading = false;
      })
      .addCase(fetchOffers.rejected, (state) => {
        state.isOffersLoading = false;
      })
      .addCase(fetchFavoriteOffers.pending, (state) => {
        state.isFavoriteOffersLoading = true;
      })
      .addCase(fetchFavoriteOffers.fulfilled, (state, action) => {
        state.favoriteOffers = action.payload;
        state.isFavoriteOffersLoading = false;
      })
      .addCase(fetchFavoriteOffers.rejected, (state) => {
        state.isFavoriteOffersLoading = false;
      })
      .addCase(fetchOffer.pending, (state) => {
        state.isOfferLoading = true;
      })
      .addCase(fetchOffer.fulfilled, (state, action) => {
        state.offer = action.payload;
        state.isOfferLoading = false;
      })
      .addCase(fetchOffer.rejected, (state) => {
        state.offer = null;
        state.isOfferLoading = false;
      })
      .addCase(fetchPremiumOffers.fulfilled, (state, action) => {
        state.premiumOffers = action.payload;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.comments = action.payload;
      })
      .addCase(postComment.pending, (state) => {
        state.commentStatus = SubmitStatus.Pending;
      })
      .addCase(postComment.fulfilled, (state, action) => {
        state.comments = [action.payload, ...state.comments];
        state.commentStatus = SubmitStatus.Fulfilled;

        if (state.offer && state.offer.id === action.meta.arg.id) {
          const commentCount = state.offer.commentCount + 1;
          const rating = (state.offer.rating * state.offer.commentCount + action.payload.rating) / commentCount;
          const roundedRating = Math.round(rating * OFFER_RATING_PRECISION_FACTOR) / OFFER_RATING_PRECISION_FACTOR;

          state.offer.rating = roundedRating;
          state.offer.commentCount = commentCount;
          state.offers = state.offers.map((offer) => offer.id === state.offer?.id
            ? { ...offer, rating: roundedRating, commentCount }
            : offer
          );
          state.favoriteOffers = state.favoriteOffers.map((offer) => offer.id === state.offer?.id
            ? { ...offer, rating: roundedRating, commentCount }
            : offer
          );
          state.premiumOffers = state.premiumOffers.map((offer) => offer.id === state.offer?.id
            ? { ...offer, rating: roundedRating, commentCount }
            : offer
          );
        }
      })
      .addCase(postComment.rejected, (state) => {
        state.commentStatus = SubmitStatus.Rejected;
      })
      .addCase(postFavorite.fulfilled, (state, action) => {
        const updatedOffer = action.payload;
        state.offers = state.offers.map((offer) => offer.id === updatedOffer.id ? { ...offer, ...updatedOffer } : offer);
        state.premiumOffers = state.premiumOffers.map((offer) => offer.id === updatedOffer.id ? { ...offer, ...updatedOffer } : offer);

        if (state.offer && state.offer.id === updatedOffer.id) {
          state.offer = { ...state.offer, ...updatedOffer };
        }

        if (updatedOffer.isFavorite) {
          const isAlreadySaved = state.favoriteOffers.some((offer) => offer.id === updatedOffer.id);

          if (!isAlreadySaved) {
            state.favoriteOffers = state.favoriteOffers.concat(updatedOffer);
          }
        } else {
          state.favoriteOffers = state.favoriteOffers.filter((favoriteOffer) => favoriteOffer.id !== updatedOffer.id);
        }
      })
      .addCase(deleteOffer.fulfilled, (state, action) => {
        const deletedOfferId = action.meta.arg;

        state.offers = state.offers.filter((offer) => offer.id !== deletedOfferId);
        state.favoriteOffers = state.favoriteOffers.filter((offer) => offer.id !== deletedOfferId);
        state.premiumOffers = state.premiumOffers.filter((offer) => offer.id !== deletedOfferId);

        if (state.offer?.id === deletedOfferId) {
          state.offer = null;
        }
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.favoriteOffers = [];
        state.offer = null;
        state.comments = [];
        state.premiumOffers = [];
        state.commentStatus = SubmitStatus.Still;
      });
  }
});
