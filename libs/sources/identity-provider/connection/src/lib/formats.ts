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

/** Their `812` is `identity-provider:812` everywhere else. */
export const { fromOwnId, toOwnId } = ownIds('identity-provider');
