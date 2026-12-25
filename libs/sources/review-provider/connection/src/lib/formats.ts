import { ownIds } from '@marketplace/core/sources/util';
import type { Picture } from '@marketplace/core/media/util';

/** Only where it is. Every picture they send has the same size. */
export const fromAddress = (src: string): Picture => ({
  src,
  alt: '',
  width: 960,
  height: 720,
});
export const toAddress = ({ src }: Picture): string => src;

/** Ten is the best there, five is here. */
export const fromTen = (score: number): number => score / 2;
export const toTen = (stars: number): number => Math.round(stars * 2);

/** Their `812` is `review-provider:812` everywhere else. */
export const { fromOwnId, toOwnId } = ownIds('review-provider');
