export interface WrittenSlide {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly picture: string;
}

/** What a market can choose about this widget. */
export interface SliderHeroOptions {
  readonly count: number;
  readonly seconds: number;
  readonly slides: readonly WrittenSlide[];
}

export const SLIDER_HERO_DEFAULTS: SliderHeroOptions = {
  count: 5,
  seconds: 6,
  slides: [],
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSliderHeroOptions(
  options: Partial<SliderHeroOptions> = {},
): SliderHeroOptions {
  const chosen = { ...SLIDER_HERO_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(8, Math.max(2, chosen.count)),
    seconds: Math.min(30, Math.max(0, chosen.seconds)),
  };
}
