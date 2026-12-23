/** One line in the studio. */
export interface SignInsTodayPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface SignInsTodayOptions {
  readonly title: string;
  readonly rows: readonly SignInsTodayPoint[];
}

export const SIGN_INS_TODAY_DEFAULTS: SignInsTodayOptions = {
  title: 'Sign-ins today',
  rows: [
    {
      label: '07:00',
      value: 140,
    },
    {
      label: '09:00',
      value: 620,
    },
    {
      label: '11:00',
      value: 410,
    },
    {
      label: '13:00',
      value: 380,
    },
    {
      label: '15:00',
      value: 290,
    },
  ],
};

/** Fills the gaps. */
export function readSignInsTodayOptions(
  options: Partial<SignInsTodayOptions> = {},
): SignInsTodayOptions {
  return { ...SIGN_INS_TODAY_DEFAULTS, ...options };
}
