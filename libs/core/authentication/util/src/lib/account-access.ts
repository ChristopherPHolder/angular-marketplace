/** What the pages about signing in and staying safe send and get back. */

export interface NewAccount {
  readonly name: string;
  readonly email: string;
  readonly password: string;
}

/** A code is on its way, or it looks the same because nobody has that address. */
export interface SentCode {
  /** Only from a demo, which sends no e-mail and shows the code instead. */
  readonly code?: string;
}

/** `code-needed` when somebody protects their account with a second step. */
export type SignInStep = 'signed-in' | 'code-needed';

export interface SecondStep {
  readonly isOn: boolean;
  /** Recovery codes that were not used yet. */
  readonly codesLeft: number;
}

/** What somebody's authenticator app has to know. */
export interface SecondStepSetup {
  /** To type in by hand. */
  readonly key: string;
  /** The same as a link that such an app opens. */
  readonly link: string;
}

/** Somewhere somebody is signed in. */
export interface Device {
  readonly id: string;
  readonly browser: string;
  readonly system: string;
  /** An agent is a program with a key, in the name of whoever made it. */
  readonly kind: 'phone' | 'tablet' | 'computer' | 'agent';
  readonly isThisOne: boolean;
  readonly openedAt: string;
  readonly lastSeenAt: string;
}

/** Somebody to try a demo as. A real market has none. */
export interface TryPerson {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly role: string;
}
