import { defineInteraction } from '@marketplace/core/interactions/util';
import { Variant } from './variants';

export const pickingAVariant = defineInteraction({
  name: 'picking-a-variant',
  choices: ['update-in-place', 'slide-to-the-image', 'open-a-sheet'],
  standard: 'update-in-place',
});

export type PickingChoice = (typeof pickingAVariant.choices)[number];

/** A desktop has room for all options, so a sheet would only hide them. */
export function choiceFor(
  screen: 'phone' | 'desktop',
  choice: PickingChoice,
): PickingChoice {
  return screen === 'desktop' && choice === 'open-a-sheet'
    ? 'update-in-place'
    : choice;
}

export interface PickingResponse {
  /** The picture to show, or `undefined` to leave the gallery alone. */
  readonly image?: number;
  /** Slide there, or swap it without movement. */
  readonly slides: boolean;
  /** For the sheet: whether it has done its job. */
  readonly closesSheet: boolean;
}

/** What should happen after another variant was picked. */
export function responseTo(
  choice: PickingChoice,
  before: Variant | undefined,
  after: Variant | undefined,
): PickingResponse {
  // Another size has the same pictures. Moving would lose the one being looked at.
  const isOther = after?.image !== undefined && after.image !== before?.image;
  return {
    ...(isOther && { image: after.image }),
    slides: isOther && choice === 'slide-to-the-image',
    closesSheet: choice === 'open-a-sheet' && !!after?.isAvailable,
  };
}
