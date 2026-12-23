import type { RecordCount } from './own-records';

/** How long somebody can change their mind after they closed their account. */
export const DAYS_TO_COME_BACK = 30;

const DAY = 86_400_000;

/** Why somebody leaves, for whoever wants to make it better. */
export const LEAVING_REASONS = [
  { value: 'too-many-messages', label: 'You write to me too often' },
  { value: 'not-needed', label: 'I don’t need it any more' },
  { value: 'not-found', label: 'I didn’t find what I was looking for' },
  { value: 'trust', label: 'I don’t feel safe here' },
  { value: 'other-account', label: 'I have another account' },
  { value: 'other', label: 'Something else' },
] as const;

export type LeavingReason = (typeof LEAVING_REASONS)[number]['value'];

export interface ClosingRequest {
  readonly reason?: LeavingReason;
  readonly text?: string;
}

/** An account that is going to close. */
export interface Closing {
  readonly askedAt: string;
  /** The last moment to change one's mind. */
  readonly closesAt: string;
}

export interface ClosingState {
  /** What has to end first, such as orders on their way. */
  readonly open: readonly RecordCount[];
  readonly closing?: Closing;
}

export function closingFrom(now: Date): Closing {
  return {
    askedAt: now.toISOString(),
    closesAt: new Date(now.getTime() + DAYS_TO_COME_BACK * DAY).toISOString(),
  };
}

export function isDue({ closesAt }: Closing, now: Date): boolean {
  return Date.parse(closesAt) <= now.getTime();
}
