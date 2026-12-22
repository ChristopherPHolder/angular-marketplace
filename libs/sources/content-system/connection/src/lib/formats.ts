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
export const fromOwnId = (id: string): string => `content-system:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string =>
  id.replace(/^content-system:/, '');

/** Reads their word for something. What the content system invents later becomes `otherwise`. */
export function ourWord<Ours extends string>(
  theirs: Readonly<Record<Ours, string>>,
  word: string,
  otherwise: Ours,
): Ours {
  return (
    (Object.keys(theirs) as Ours[]).find((ours) => theirs[ours] === word) ??
    otherwise
  );
}
