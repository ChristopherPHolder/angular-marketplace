import { defineInteraction } from '@marketplace/core/interactions/util';

export const swipingACard = defineInteraction({
  name: 'swiping-a-card',
  choices: ['nothing', 'next-image', 'save-or-skip', 'show-actions'],
  standard: 'nothing',
});

export type SwipingChoice = (typeof swipingACard.choices)[number];
export type SwipeSide = 'left' | 'right';
export type SwipeAction =
  | 'previous-image'
  | 'next-image'
  | 'skip'
  | 'save'
  | 'show-actions'
  | 'hide-actions';

const ACTIONS: Readonly<
  Record<SwipingChoice, Readonly<Record<SwipeSide, SwipeAction>> | undefined>
> = {
  nothing: undefined,
  'next-image': { left: 'next-image', right: 'previous-image' },
  'save-or-skip': { left: 'skip', right: 'save' },
  'show-actions': { left: 'show-actions', right: 'hide-actions' },
};

/** Images and hidden actions turn around with the reading direction, saving doesn't. */
export function actionOf(
  choice: SwipingChoice,
  side: SwipeSide,
  rightToLeft = false,
): SwipeAction | undefined {
  const turns = rightToLeft && choice !== 'save-or-skip';
  const meant = turns ? (side === 'left' ? 'right' : 'left') : side;
  return ACTIONS[choice]?.[meant];
}

/**
 * The buttons a card needs next to swiping. A mouse, a keyboard and many
 * assistive tools can't swipe, so leaving them out hides the feature.
 */
export function buttonsFor(choice: SwipingChoice): SwipeAction[] {
  const actions = ACTIONS[choice];
  if (!actions) return [];
  // One button that opens the actions is enough. They close like any menu.
  return choice === 'show-actions'
    ? ['show-actions']
    : choice === 'next-image'
      ? [actions.right, actions.left]
      : [actions.left, actions.right];
}

const FAR = 60;
const SHORT = 20;
/** Pixels per millisecond. */
const FAST = 0.4;

/** Which way a finger went, when it was far or fast enough, and not mostly up or down. */
export function sideOf(
  x: number,
  y: number,
  milliseconds: number,
): SwipeSide | undefined {
  const distance = Math.abs(x);
  if (distance <= Math.abs(y)) return undefined;
  const isFlick = distance >= SHORT && distance / milliseconds >= FAST;
  if (distance < FAR && !isFlick) return undefined;
  return x < 0 ? 'left' : 'right';
}
