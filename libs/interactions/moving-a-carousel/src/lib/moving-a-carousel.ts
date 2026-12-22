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
