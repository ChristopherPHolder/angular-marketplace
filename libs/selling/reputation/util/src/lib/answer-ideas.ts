import type { Review } from '@marketplace/entities/review/model';

const HAPPY = [
  'Thank you, {name}! Enjoy it.',
  'Glad you like it, {name}. See you again!',
];
const MIXED = [
  'Thank you, {name}. What would have made it perfect?',
  'Good to know, {name}. We’ll pay more attention to that.',
];
const UNHAPPY = [
  'I’m sorry, {name}. Write to me, and we’ll make it right.',
  'That shouldn’t have happened, {name}. Thank you for being honest.',
];

/** Ways to begin an answer, in English and with a place for the `name`. */
export function answerIdeas({
  rating,
}: Pick<Review, 'rating'>): readonly string[] {
  if (rating >= 4.5) return HAPPY;
  return rating >= 3 ? MIXED : UNHAPPY;
}

/** What to call somebody: `Ada Field` is `Ada`. */
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0];
}
