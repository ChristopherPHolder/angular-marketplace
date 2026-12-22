/**
 * A brand or partner, and what to say about it. `picture` is the address of
 * its logo, `link` where it leads.
 */
export interface Brand {
  readonly brand: string;
  readonly text?: string;
  readonly picture?: string;
  readonly link?: string;
}

/** What a market can choose about this widget. */
export interface BrandWallOptions {
  readonly title: string;
  readonly brands: readonly Brand[];
}

export const BRAND_WALL_DEFAULTS: BrandWallOptions = {
  title: 'Names you know',
  brands: [
    {
      brand: 'Oskelund',
      text: '',
      picture: '',
      link: 'search/results?q=Oskelund',
    },
    {
      brand: 'Velmora',
      text: '',
      picture: '',
      link: 'search/results?q=Velmora',
    },
    {
      brand: 'Fennwick',
      text: '',
      picture: '',
      link: 'search/results?q=Fennwick',
    },
    {
      brand: 'Lumenary',
      text: '',
      picture: '',
      link: 'search/results?q=Lumenary',
    },
    {
      brand: 'Tarnwick',
      text: '',
      picture: '',
      link: 'search/results?q=Tarnwick',
    },
    {
      brand: 'Quillstone',
      text: '',
      picture: '',
      link: 'search/results?q=Quillstone',
    },
    {
      brand: 'Briarlow',
      text: '',
      picture: '',
      link: 'search/results?q=Briarlow',
    },
    {
      brand: 'Pellworth',
      text: '',
      picture: '',
      link: 'search/results?q=Pellworth',
    },
  ],
};

/** Fills the gaps. */
export function readBrandWallOptions(
  options: Partial<BrandWallOptions> = {},
): BrandWallOptions {
  return { ...BRAND_WALL_DEFAULTS, ...options };
}
