/** One line in the studio. */
export interface ProtectionBadgeCheck {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ProtectionBadgeOptions {
  readonly title: string;
  readonly checks: readonly ProtectionBadgeCheck[];
}

export const PROTECTION_BADGE_DEFAULTS: ProtectionBadgeOptions = {
  title: 'Every order is protected',
  checks: [
    {
      name: 'It comes, or you get your money back',
      text: 'When nothing has arrived a week after the last day we named, tell us.',
    },
    {
      name: 'It is what the seller said',
      text: 'When it isn’t, you send it back, and we pay for the parcel.',
    },
    {
      name: 'Somebody decides',
      text: 'When you and the seller don’t agree, we look at both sides within five days.',
    },
  ],
};

/** Fills the gaps. */
export function readProtectionBadgeOptions(
  options: Partial<ProtectionBadgeOptions> = {},
): ProtectionBadgeOptions {
  return { ...PROTECTION_BADGE_DEFAULTS, ...options };
}
