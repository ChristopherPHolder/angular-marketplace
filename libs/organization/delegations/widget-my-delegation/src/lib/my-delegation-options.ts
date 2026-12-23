/** One line in the studio. */
export interface MyDelegationThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface MyDelegationOptions {
  readonly title: string;
  readonly rows: readonly MyDelegationThing[];
}

export const MY_DELEGATION_DEFAULTS: MyDelegationOptions = {
  title: 'Before you are away',
  rows: [
    {
      name: 'Name a cover',
      text: 'Somebody with the same limit',
    },
    {
      name: 'Set the days',
      text: 'From the first to the last',
    },
    {
      name: 'Tell your team',
      text: 'So they know whom to ask',
    },
  ],
};

/** Fills the gaps. */
export function readMyDelegationOptions(
  options: Partial<MyDelegationOptions> = {},
): MyDelegationOptions {
  return { ...MY_DELEGATION_DEFAULTS, ...options };
}
