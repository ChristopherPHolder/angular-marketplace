import { defineInteraction } from '@marketplace/core/interactions/util';

export const appearingOnScreen = defineInteraction({
  name: 'appearing-on-screen',
  choices: ['nothing', 'fade', 'slide', 'scale', 'one-after-another'],
  standard: 'nothing',
});

export type AppearingChoice = (typeof appearingOnScreen.choices)[number];

/** Milliseconds between two things that come one after another. */
const STEP = 70;
/** From here on all come together, so nobody waits for the end of a long list. */
const LONGEST_ROW = 8;

/** Where the movement starts. It always ends at the normal look. */
export function startOf(choice: AppearingChoice): Keyframe | undefined {
  switch (choice) {
    case 'nothing':
      return undefined;
    case 'fade':
      return { opacity: 0 };
    case 'scale':
      return { opacity: 0, transform: 'scale(0.94)' };
    case 'slide':
    case 'one-after-another':
      return { opacity: 0, transform: 'translateY(1.5rem)' };
  }
}

export function delayOf(choice: AppearingChoice, place: number): number {
  return choice === 'one-after-another'
    ? Math.min(place, LONGEST_ROW) * STEP
    : 0;
}
