import type { History } from 'history';
import type { AxiosError, AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import type {
  Comment,
  CommentAuth,
  FavoriteAuth,
  NewOffer,
  Offer,
  OfferPreview,
  UpdateOffer,
  User,
  UserAuth,
  UserRegister,
} from '../types/types';
import { ApiRoute, AppRoute, HttpCode } from '../const';
import { Token } from '../utils';

type Extra = {
  api: AxiosInstance;
  history: History;
}

const getCommentsUrl = (id: Offer['id']) =>
  `${ApiRoute.Offers}/${id}/comments`;

export const Action = {
  FETCH_OFFERS: 'offers/fetch',
  FETCH_OFFER: 'offer/fetch',
  POST_OFFER: 'offer/post-offer',
  EDIT_OFFER: 'offer/edit-offer',
  DELETE_OFFER: 'offer/delete-offer',
  FETCH_FAVORITE_OFFERS: 'offers/fetch-favorite',
  FETCH_PREMIUM_OFFERS: 'offers/fetch-premium',
  FETCH_COMMENTS: 'offer/fetch-comments',
  POST_COMMENT: 'offer/post-comment',
  POST_FAVORITE: 'offer/post-favorite',
  LOGIN_USER: 'user/login',
  LOGOUT_USER: 'user/logout',
  FETCH_USER_STATUS: 'user/fetch-status',
  REGISTER_USER: 'user/register'
};

export const fetchOffers = createAsyncThunk<OfferPreview[], undefined, { extra: Extra }>(
  Action.FETCH_OFFERS,
  async (_, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<OfferPreview[]>(ApiRoute.Offers);

    return data;
  });

export const fetchFavoriteOffers = createAsyncThunk<OfferPreview[], undefined, { extra: Extra }>(
  Action.FETCH_FAVORITE_OFFERS,
  async (_, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<OfferPreview[]>(ApiRoute.Favorites);

    return data;
  });

export const fetchOffer = createAsyncThunk<Offer, Offer['id'], { extra: Extra }>(
  Action.FETCH_OFFER,
  async (id, { extra }) => {
    const { api, history } = extra;

    try {
      const { data } = await api.get<Offer>(`${ApiRoute.Offers}/${id}`);

      return data;
    } catch (error) {
      const axiosError = error as AxiosError;

      if (axiosError.response?.status === HttpCode.NotFound) {
        history.push(AppRoute.NotFound);
      }

      return Promise.reject(error);
    }
  });

export const postOffer = createAsyncThunk<Offer, NewOffer, { extra: Extra }>(
  Action.POST_OFFER,
  async (newOffer, { extra, dispatch }) => {
    const { api, history } = extra;
    const { data } = await api.post<Offer>(ApiRoute.Offers, newOffer);

    void dispatch(fetchOffers()).catch(() => undefined);
    history.push(`${AppRoute.Property}/${data.id}`);

    return data;
  });

export const editOffer = createAsyncThunk<Offer, UpdateOffer, { extra: Extra }>(
  Action.EDIT_OFFER,
  async ({ id, ...offer }, { extra, dispatch }) => {
    const { api, history } = extra;
    const { data } = await api.patch<Offer>(`${ApiRoute.Offers}/${id}`, offer);

    void dispatch(fetchOffers()).catch(() => undefined);
    history.push(`${AppRoute.Property}/${data.id}`);

    return data;
  });

export const deleteOffer = createAsyncThunk<void, string, { extra: Extra }>(
  Action.DELETE_OFFER,
  async (id, { extra, dispatch }) => {
    const { api, history } = extra;
    await api.delete(`${ApiRoute.Offers}/${id}`);

    void dispatch(fetchOffers()).catch(() => undefined);
    history.push(AppRoute.Root);
  });

export const fetchPremiumOffers = createAsyncThunk<OfferPreview[], string, { extra: Extra }>(
  Action.FETCH_PREMIUM_OFFERS,
  async (cityName, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<OfferPreview[]>(ApiRoute.Premium, {
      params: { city: cityName },
    });

    return data;
  });

export const fetchComments = createAsyncThunk<Comment[], Offer['id'], { extra: Extra }>(
  Action.FETCH_COMMENTS,
  async (id, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Comment[]>(getCommentsUrl(id));

    return data;
  });

export const fetchUserStatus = createAsyncThunk<User, undefined, { extra: Extra }>(
  Action.FETCH_USER_STATUS,
  async (_, { extra, dispatch }) => {
    const { api } = extra;

    if (!Token.get()) {
      return Promise.reject(new Error('Authorization token is missing.'));
    }

    try {
      const { data } = await api.get<User>(ApiRoute.Login);

      void dispatch(fetchFavoriteOffers()).catch(() => undefined);

      return data;
    } catch (error) {
      const axiosError = error as AxiosError;

      if (axiosError.response?.status === HttpCode.NoAuth) {
        Token.drop();
      }

      return Promise.reject(error);
    }
  });

export const loginUser = createAsyncThunk<User, UserAuth, { extra: Extra }>(
  Action.LOGIN_USER,
  async ({ email, password }, { extra, dispatch }) => {
    const { api, history } = extra;
    const { data } = await api.post<{ token: string }>(ApiRoute.Login, { email, password });

    Token.save(data.token);

    const { data: user } = await api.get<User>(ApiRoute.Login);

    void dispatch(fetchOffers()).catch(() => undefined);
    void dispatch(fetchFavoriteOffers()).catch(() => undefined);
    history.push(AppRoute.Root);

    return user;
  });

export const logoutUser = createAsyncThunk<void, undefined, { extra: Extra }>(
  Action.LOGOUT_USER,
  async (_, { extra, dispatch }) => {
    const { history } = extra;

    Token.drop();

    void dispatch(fetchOffers()).catch(() => undefined);
    history.push(AppRoute.Root);
  });

export const registerUser = createAsyncThunk<void, UserRegister, { extra: Extra }>(
  Action.REGISTER_USER,
  async ({ avatar, ...userData }, { extra }) => {
    const { api, history } = extra;

    await api.post<User>(ApiRoute.Register, userData);

    if (avatar) {
      try {
        const { data } = await api.post<{ token: string }>(ApiRoute.Login, {
          email: userData.email,
          password: userData.password,
        });

        Token.save(data.token);

        const payload = new FormData();
        payload.append('avatar', avatar);
        await api.post(ApiRoute.Avatar, payload);
      } catch {
        // The error is already shown by the response interceptor.
        // Registration itself has succeeded, so the user can still sign in.
      } finally {
        Token.drop();
      }
    }

    history.push(AppRoute.Login);
  });

export const postComment = createAsyncThunk<Comment, CommentAuth & { id: string }, { extra: Extra }>(
  Action.POST_COMMENT,
  async ({ id, ...comment }, { extra }) => {
    const { api } = extra;
    const { data } = await api.post<Comment>(getCommentsUrl(id), comment);

    return data;
  });

export const postFavorite = createAsyncThunk<Offer, FavoriteAuth, { extra: Extra }>(
  Action.POST_FAVORITE,
  async ({ id, isFavorite }, { extra }) => {
    const { api } = extra;
    const { data } = isFavorite
      ? await api.post<Offer>(`${ApiRoute.Favorites}/${id}`)
      : await api.delete<Offer>(`${ApiRoute.Favorites}/${id}`);

    return data;
  });
