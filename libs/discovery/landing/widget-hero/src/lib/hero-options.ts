/** What a market can choose about this widget. */
export interface HeroOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly placeholder: string;
  readonly popular: readonly string[];
  readonly video: string;
}

export const HERO_DEFAULTS: HeroOptions = {
  title: 'Find something good',
  text: 'New and used, from people nearby and shops you can trust.',
  link: 'See what is new',
  path: 'search/results/results?sort=-publishedAt',
  placeholder: 'What are you looking for?',
  popular: ['Bikes', 'Sofas', 'Cameras'],
  video: '/media/demo/hero.mp4',
};

/** Fills the gaps. */
export function readHeroOptions(
  options: Partial<HeroOptions> = {},
): HeroOptions {
  return { ...HERO_DEFAULTS, ...options };
}
