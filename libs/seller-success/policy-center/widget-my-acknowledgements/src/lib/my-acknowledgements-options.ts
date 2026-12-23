/** One line in the studio. */
export interface MyAcknowledgementsThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface MyAcknowledgementsOptions {
  readonly title: string;
  readonly rows: readonly MyAcknowledgementsThing[];
}

export const MY_ACKNOWLEDGEMENTS_DEFAULTS: MyAcknowledgementsOptions = {
  title: 'Rules to accept',
  rows: [
    {
      name: 'Terms of selling',
      text: 'Once a year',
    },
    {
      name: 'Prohibited items',
      text: 'When the list changes',
    },
    {
      name: 'Data protection',
      text: 'Before the first order',
    },
  ],
};

/** Fills the gaps. */
export function readMyAcknowledgementsOptions(
  options: Partial<MyAcknowledgementsOptions> = {},
): MyAcknowledgementsOptions {
  return { ...MY_ACKNOWLEDGEMENTS_DEFAULTS, ...options };
}
