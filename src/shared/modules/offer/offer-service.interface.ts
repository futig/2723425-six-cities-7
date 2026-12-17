import { DocumentType } from '@typegoose/typegoose';
import { OfferEntity } from './offer.entity.js';
import { CreateOfferDto } from './dto/create-offer.dto.js';
import { UpdateOfferDto } from './dto/update-offer.dto.js';
import { City, DocumentExists } from '../../types/index.js';

export type CreateOfferData = CreateOfferDto & {
  authorId: string;
  postDate: Date;
};

export interface OfferService extends DocumentExists {
  create(dto: CreateOfferData): Promise<DocumentType<OfferEntity>>;
  findById(offerId: string): Promise<DocumentType<OfferEntity> | null>;
  find(count?: number): Promise<DocumentType<OfferEntity>[]>;
  findPremiumByCity(city: City): Promise<DocumentType<OfferEntity>[]>;
  findFavorites(userId: string): Promise<DocumentType<OfferEntity>[]>;
  updateById(offerId: string, dto: UpdateOfferDto): Promise<DocumentType<OfferEntity> | null>;
  deleteById(offerId: string): Promise<DocumentType<OfferEntity> | null>;
  exists(offerId: string): Promise<boolean>;
  isAuthor(offerId: string, userId: string): Promise<boolean>;
  incrementCommentCount(offerId: string, commentRating: number): Promise<DocumentType<OfferEntity> | null>;
}
