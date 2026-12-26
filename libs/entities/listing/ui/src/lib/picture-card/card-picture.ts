import type { Picture } from '@marketplace/core/media/util';

/** One thing on a picture card: how it looks, what it is called and where it leads. */
export interface CardPicture {
  readonly id: string;
  readonly label: string;
  /** What matters most about it, such as its price. */
  readonly note?: string;
  readonly path: string;
  readonly picture?: Picture;
}
