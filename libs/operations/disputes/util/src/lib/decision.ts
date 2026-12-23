import type { Outcome } from './outcome';

/** What is sent to the server, which works out and moves the money. */
export interface DisputeDecision {
  readonly outcome: Outcome;
  /** The part that goes back when they share it, from 1 to 99. */
  readonly share?: number;
  /** Both sides read it. */
  readonly words: string;
}
