/** What a market can choose about this widget. */
export interface SignInPromptOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const SIGN_IN_PROMPT_DEFAULTS: SignInPromptOptions = {
  title: 'Sign in to see more',
  text: 'Your favourites, your orders and your messages wait for you.',
  link: 'Sign in',
  path: 'account/access',
  canClose: true,
};

/** Fills the gaps. */
export function readSignInPromptOptions(
  options: Partial<SignInPromptOptions> = {},
): SignInPromptOptions {
  return { ...SIGN_IN_PROMPT_DEFAULTS, ...options };
}
