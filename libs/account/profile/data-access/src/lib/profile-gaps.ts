import { User } from '@marketplace/entities/user/model';

/** Something that makes others trust somebody, in the order it helps most. */
export type ProfilePart = 'picture' | 'about' | 'city' | 'verified';

export interface ProfilePoint {
  readonly part: ProfilePart;
  readonly isThere: boolean;
}

/** Shorter than this says nothing about a person. */
const ENOUGH_WORDS = 5;

/** What others see of somebody already, and what is missing. */
export function profilePoints({
  picture,
  about = '',
  city,
  verified,
}: User): readonly ProfilePoint[] {
  const words = about.trim().split(/\s+/).filter(Boolean);
  return [
    { part: 'picture', isThere: Boolean(picture) },
    { part: 'about', isThere: words.length >= ENOUGH_WORDS },
    { part: 'city', isThere: Boolean(city?.trim()) },
    { part: 'verified', isThere: verified },
  ];
}
