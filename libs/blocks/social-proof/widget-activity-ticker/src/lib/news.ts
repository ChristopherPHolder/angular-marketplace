import { Picture } from '@marketplace/core/media/util';

/** Something that happened: a new thing, or a review when it has an author. */
export interface News {
  readonly id: string;
  readonly listingId: string;
  readonly name: string;
  readonly picture?: Picture;
  readonly city?: string;
  readonly author?: string;
  readonly stars?: number;
}
