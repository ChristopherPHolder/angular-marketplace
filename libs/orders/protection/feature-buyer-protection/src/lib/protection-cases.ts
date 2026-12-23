/** Something that can go wrong, what we do about it and until when. */
export interface ProtectionCase {
  readonly id: string;
  readonly name: string;
  /** What somebody gets. */
  readonly get: string;
  readonly until: string;
  /** What we ask for, so that it goes quickly. */
  readonly bring: string;
  /** Where to ask for it, and the switch of that page. */
  readonly module: string;
  readonly path: string;
  readonly action: string;
}

const CLAIM = {
  module: 'orders/claims',
  path: 'orders/claims/open-a-claim',
  action: 'Report a problem',
} as const;

export const PROTECTION_CASES: readonly ProtectionCase[] = [
  {
    id: 'missing',
    name: 'It never arrived',
    get: 'All your money back, or another one if the seller still has one.',
    until: 'From the day after it was promised, for 30 days.',
    bring: 'Nothing. We ask the carrier where it is.',
    ...CLAIM,
  },
  {
    id: 'different',
    name: 'It isn’t what the listing said',
    get: 'All your money back when you send it back, or a part of it when you keep it.',
    until: 'Within 30 days from the day it arrived.',
    bring: 'A photo of what is different.',
    ...CLAIM,
  },
  {
    id: 'broken',
    name: 'It came broken',
    get: 'A repair, another one or your money. You choose.',
    until: 'Within 30 days. After that, the warranty helps for two years.',
    bring: 'Photos of the damage and of the box it came in.',
    ...CLAIM,
  },
  {
    id: 'changed',
    name: 'I don’t like it',
    get: 'Your money back, without what the parcel cost.',
    until: 'Within 30 days, unused and in its box.',
    bring: 'Nothing. You don’t have to say why.',
    module: 'orders/returns',
    path: 'orders/returns',
    action: 'Send something back',
  },
];

/** What happens to the money, from paying to the end. */
export const PROTECTION_STEPS: readonly {
  readonly name: string;
  readonly text: string;
}[] = [
  {
    name: 'You pay us, not the seller',
    text: 'Your money waits with us. The seller sees that it is there, and can’t touch it.',
  },
  {
    name: 'The seller sends it',
    text: 'You can follow the parcel. If it never comes, you get everything back.',
  },
  {
    name: 'You look at it for 3 days',
    text: 'Unpack it, try it, compare it with the listing. Tell us when something is wrong.',
  },
  {
    name: 'The seller gets the money',
    text: 'After the 3 days, or earlier when you say that all is well.',
  },
];

export const NOT_PROTECTED: readonly string[] = [
  'What you paid outside of this site, such as in cash or by bank transfer',
  'What you used, washed or changed before you sent it back',
  'Things made only for you, unless they are broken',
  'Tickets and downloads, once you used them',
];
