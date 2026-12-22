import { defineInteraction } from '@marketplace/core/interactions/util';

export const movingACarousel = defineInteraction({
  name: 'moving-a-carousel',
  choices: ['drag', 'arrows', 'dots', 'thumbnails', 'automatic', 'wheel'],
  standard: 'arrows',
});

export type MovingChoice = (typeof movingACarousel.choices)[number];

/** What a carousel shows and does. Swiping with a finger always works. */
export interface CarouselControls {
  readonly arrows: boolean;
  readonly dots: boolean;
  readonly thumbnails: boolean;
  /** Milliseconds per slide. `0` never moves by itself. */
  readonly autoplay: number;
  /** Has to be there with `autoplay`: moving things must be stoppable. */
  readonly pauseButton: boolean;
}

const NONE: CarouselControls = {
  arrows: false,
  dots: false,
  thumbnails: false,
  autoplay: 0,
  pauseButton: false,
};

const CONTROLS: Readonly<Record<MovingChoice, CarouselControls>> = {
  // Dragging and the wheel are extras for a mouse. Everyone else has the arrows.
  drag: { ...NONE, arrows: true },
  wheel: { ...NONE, arrows: true },
  arrows: { ...NONE, arrows: true },
  dots: { ...NONE, dots: true },
  thumbnails: { ...NONE, thumbnails: true },
  automatic: { ...NONE, dots: true, autoplay: 6000, pauseButton: true },
};

/** A phone has no wheel and swipes instead of dragging. Dots show there is more. */
export function choiceFor(
  screen: 'phone' | 'desktop',
  choice: MovingChoice,
): MovingChoice {
  return screen === 'phone' && (choice === 'wheel' || choice === 'drag')
    ? 'dots'
    : choice;
}

export function controlsFor(
  choice: MovingChoice,
  wantsLessMotion = false,
): CarouselControls {
  const controls = CONTROLS[choice];
  return wantsLessMotion
    ? { ...controls, autoplay: 0, pauseButton: false }
    : controls;
}
