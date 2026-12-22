/** Why somebody stops an order, in words the seller can read. */
export interface Reason {
  readonly text: string;
  /** Said back at once, because it may change their mind. */
  readonly answer?: string;
}

export const REASONS: readonly Reason[] = [
  {
    text: 'I ordered the wrong thing',
    answer:
      'You can order the right one at once. Nobody has to send this back.',
  },
  { text: 'It takes too long', answer: 'It should be with you on {day}.' },
  {
    text: 'The address is wrong',
    answer:
      'Write to the seller first. As long as nobody packed it, they can still change the address.',
  },
  { text: 'I found it for less somewhere else' },
  { text: 'I don’t need it any more' },
];
