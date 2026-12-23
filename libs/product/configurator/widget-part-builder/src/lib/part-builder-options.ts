/** One line in the studio. */
export interface PartBuilderPart {
  readonly group: string;
  readonly name: string;
  readonly price: number;
}

/** What a market can choose about this widget. */
export interface PartBuilderOptions {
  readonly title: string;
  readonly parts: readonly PartBuilderPart[];
}

export const PART_BUILDER_DEFAULTS: PartBuilderOptions = {
  title: 'Build your own',
  parts: [
    {
      group: 'Base',
      name: 'Small',
      price: 120,
    },
    {
      group: 'Base',
      name: 'Large',
      price: 180,
    },
    {
      group: 'Top',
      name: 'Laminate',
      price: 60,
    },
    {
      group: 'Top',
      name: 'Solid wood',
      price: 190,
    },
    {
      group: 'Legs',
      name: 'Steel',
      price: 40,
    },
    {
      group: 'Legs',
      name: 'Adjustable',
      price: 130,
    },
  ],
};

/** Fills the gaps. */
export function readPartBuilderOptions(
  options: Partial<PartBuilderOptions> = {},
): PartBuilderOptions {
  return { ...PART_BUILDER_DEFAULTS, ...options };
}
