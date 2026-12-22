import { defineInteraction } from '@marketplace/core/interactions/util';

export const pickingAVariant = defineInteraction({
  name: 'picking-a-variant',
  choices: ['update-in-place', 'slide-to-the-image', 'open-a-sheet'],
  standard: 'update-in-place',
});

export type PickingChoice = (typeof pickingAVariant.choices)[number];

/** What was picked, such as `{ size: 'M', color: 'red' }`. */
export type Picked = Readonly<Record<string, string>>;

/** One thing that can be bought, such as the red shirt in M. */
export interface Variant {
  readonly id: string;
  readonly options: Picked;
  readonly isAvailable: boolean;
  /** The first of its pictures among those of the listing, from 0. */
  readonly image?: number;
}

export interface OptionValue {
  readonly value: string;
  readonly isPicked: boolean;
  /**
   * `available` with everything else that is picked, `sold-out` when that exists
   * but is gone, `other` when picking it changes something else.
   */
  readonly state: 'available' | 'sold-out' | 'other';
}
