import { defineInteraction } from '@marketplace/core/interactions/util';

export const pointingAtACard = defineInteraction({
  name: 'pointing-at-a-card',
  choices: ['nothing', 'lift', 'second-image', 'play-video', 'show-buttons'],
  standard: 'nothing',
});

export type PointingChoice = (typeof pointingAtACard.choices)[number];

/**
 * Fingers can't point. What is only nice to have goes away on a phone, but
 * buttons stay: they show all the time there.
 */
export function choiceFor(
  screen: 'phone' | 'desktop',
  choice: PointingChoice,
): PointingChoice {
  return screen === 'desktop' || choice === 'show-buttons' ? choice : 'nothing';
}

/** Moving the mouse across a page shouldn't start ten videos. In milliseconds. */
export function delayOf(choice: PointingChoice): number {
  return choice === 'play-video' ? 300 : 0;
}
