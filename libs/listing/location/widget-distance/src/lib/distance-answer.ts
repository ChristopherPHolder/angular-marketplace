/** What we say to what somebody typed in. */
export interface DistanceAnswer {
  readonly asked: string;
  readonly isGood: boolean;
  readonly text: string;
  readonly note: string;
}
