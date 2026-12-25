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

/** By language: `{ "en": "Buying a boat" }`. We write English, and read what there is. */
export type Localized = Readonly<Record<string, string>>;
export const fromLocalized = (texts: Localized): string =>
  texts['en'] ?? Object.values(texts)[0] ?? '';
export const toLocalized = (text: string): Localized => ({ en: text });

/** Their `812` is `content-system:812` everywhere else. */
export const { fromOwnId, toOwnId } = ownIds('content-system');
