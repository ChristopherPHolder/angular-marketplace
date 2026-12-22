import { Picture } from '@marketplace/core/media/util';
import { Money } from '@marketplace/toolkit/money';

/** A slide of the market's own, or one made of a listing. */
export interface ShownSlide {
  readonly id: string;
  readonly title: string;
  readonly text: string;
  readonly price?: Money;
  /** The page of this market it leads to. */
  readonly link: string;
  readonly picture?: Picture;
}
