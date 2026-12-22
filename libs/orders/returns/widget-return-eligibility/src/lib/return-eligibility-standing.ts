/** Where this one stands. */
export interface ReturnEligibilityStanding {
  /** Counted from 0. */
  readonly level: number;
  readonly name: string;
  readonly text: string;
  readonly value: number;
  readonly tone: 'neutral' | 'success' | 'warning' | 'danger';
}
