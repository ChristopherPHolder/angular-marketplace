/** One line in the studio. */
export interface BenefitUseThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface BenefitUseOptions {
  readonly title: string;
  readonly rows: readonly BenefitUseThing[];
}

export const BENEFIT_USE_DEFAULTS: BenefitUseOptions = {
  title: 'Benefits to use',
  rows: [
    {
      name: 'Free delivery',
      text: 'On every order',
    },
    {
      name: 'Early access',
      text: 'A day before others',
    },
    {
      name: 'Member price',
      text: 'Shown in the bag',
    },
  ],
};

/** Fills the gaps. */
export function readBenefitUseOptions(
  options: Partial<BenefitUseOptions> = {},
): BenefitUseOptions {
  return { ...BENEFIT_USE_DEFAULTS, ...options };
}
