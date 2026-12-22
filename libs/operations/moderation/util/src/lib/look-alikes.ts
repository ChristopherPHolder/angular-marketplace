import { Listing } from '@marketplace/entities/listing/model';
import { likeness } from '@marketplace/toolkit/text';
import { Fingerprint, pictureLikeness } from './fingerprint';
import type { HouseRules } from './house-rules';

/** Two pictures that are nearly the same, by their place in each listing. */
export interface PicturePair {
  readonly mine: number;
  readonly theirs: number;
  readonly likeness: number;
}

/** Another listing that looks like the one being checked. */
export interface LookAlike {
  readonly listing: Listing;
  /** From 0 to 1. */
  readonly words: number;
  readonly pictures: readonly PicturePair[];
  readonly isSameSeller: boolean;
}

/** By the address of the picture. Without one, it couldn't be looked at. */
export type Fingerprints = ReadonlyMap<string, Fingerprint>;

/** Short texts are alike by chance. */
const WORTH_COMPARING = 30;

/** Listings with the same words or pictures, the most alike first. */
export function findLookAlikes(
  listing: Listing,
  others: readonly Listing[],
  { copiedFrom }: Pick<HouseRules, 'copiedFrom'>,
  prints: Fingerprints,
): readonly LookAlike[] {
  const limit = copiedFrom / 100;
  return others
    .filter(({ id }) => id !== listing.id)
    .map((other) => ({
      listing: other,
      words: sameWords(listing, other),
      pictures: samePictures(listing, other, prints).filter(
        (pair) => pair.likeness >= limit,
      ),
      isSameSeller: other.sellerId === listing.sellerId,
    }))
    .filter(({ words, pictures }) => words >= limit || pictures.length)
    .toSorted((a, b) => scoreOf(b) - scoreOf(a));
}

/** A stranger with the same picture matters more than a second pair of the same shop. */
const scoreOf = ({ words, pictures, isSameSeller }: LookAlike) =>
  Math.max(words, ...pictures.map((pair) => pair.likeness)) +
  (isSameSeller ? 0 : 1);

function sameWords(one: Listing, other: Listing): number {
  const [mine, theirs] = [one, other].map((listing) =>
    (listing.description ?? '').trim().toLowerCase(),
  );
  return Math.min(mine.length, theirs.length) < WORTH_COMPARING
    ? 0
    : likeness(mine, theirs);
}

/** For each picture the one of the other listing that is most like it. */
function samePictures(
  one: Listing,
  other: Listing,
  prints: Fingerprints,
): readonly PicturePair[] {
  return one.pictures.flatMap(({ src }, mine) => {
    const [best] = other.pictures
      .map((picture, theirs) => ({
        mine,
        theirs,
        likeness:
          picture.src === src
            ? 1
            : pictureLikeness(
                prints.get(src) ?? '',
                prints.get(picture.src) ?? '',
              ),
      }))
      .toSorted((a, b) => b.likeness - a.likeness);
    return best ? [best] : [];
  });
}
