import { ChoiceField, oneOf } from '@marketplace/core/configuration/util';

export type Distance = 'none' | 'small' | 'medium' | 'large';

/** In units of `--space`. */
export const DISTANCES: Readonly<Record<Distance, number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
};

/** The option most arrangements have: how far their widgets are apart. */
export function distance(): ChoiceField<Distance> {
  return oneOf(
    ['none', 'small', 'medium', 'large'],
    'Distance between widgets',
    'medium',
  );
}
