import { Expose } from 'class-transformer';

export class ImageRdo {
  @Expose()
  public url!: string;
}
