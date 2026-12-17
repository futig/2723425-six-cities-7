import { CITIES, Sorting, TYPES, UserType as UserTypeEnum } from '../const';

export type CityName = typeof CITIES[number];
export type Type = typeof TYPES[number];
export type SortName = keyof typeof Sorting;

export type Location = {
  latitude: number;
  longitude: number;
};

export type City = {
  name: CityName;
  location: Location;
};

export type UserType = typeof UserTypeEnum[keyof typeof UserTypeEnum];

export type User = {
  id: string;
  name: string;
  email: string;
  avatarPath: string;
  type: UserType;
};

export type UserAuth = Pick<User, 'email'> & { password: string };
export type UserRegister = Pick<User, 'name' | 'email' | 'type'> & {
  password: string;
  avatar?: File;
};

export type Comment = {
  id: string;
  text: string;
  postDate: string;
  rating: number;
  author: User;
};

export type CommentAuth = Pick<Comment, 'text' | 'rating'>;

export type OfferBase = {
  id: string;
  title: string;
  type: Type;
  price: number;
  city: CityName;
  previewImage: string;
  isPremium: boolean;
  isFavorite: boolean;
  rating: number;
  postDate: string;
  commentCount: number;
  location?: Location;
};

export type OfferPreview = OfferBase;

export type Offer = OfferBase & {
  description: string;
  images: string[];
  bedrooms: number;
  maxAdults: number;
  goods: string[];
  author: User;
  location: Location;
};

export type FavoriteAuth = Pick<OfferBase, 'id'> & { isFavorite: boolean };

export type NewOffer = {
  title: string;
  description: string;
  city: CityName;
  previewImage: string;
  images: string[];
  isPremium: boolean;
  type: Type;
  bedrooms: number;
  maxAdults: number;
  price: number;
  goods: string[];
  location: Location;
};

export type UpdateOffer = NewOffer & Pick<Offer, 'id'>;
