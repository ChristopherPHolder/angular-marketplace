/** What a market can choose about this widget. */
export interface SignInNudgeOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly link: string;
  readonly reasons: readonly string[];
}

export const SIGN_IN_NUDGE_DEFAULTS: SignInNudgeOptions = {
  title: 'Keep what you like',
  text: 'Sign in, and find it again on every device.',
  label: 'Sign in',
  link: 'sign-in',
  reasons: [
    'Save what you want to see again',
    'Follow sellers you like',
    'Hear about it when a price drops',
  ],
};

/** Fills the gaps. */
export function readSignInNudgeOptions(
  options: Partial<SignInNudgeOptions> = {},
): SignInNudgeOptions {
  return { ...SIGN_IN_NUDGE_DEFAULTS, ...options };
}
