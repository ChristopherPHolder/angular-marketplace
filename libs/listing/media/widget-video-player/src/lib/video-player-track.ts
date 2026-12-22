/** One thing to play. */
export interface VideoPlayerTrack {
  readonly title: string;
  readonly address: string;
  /** Such as `2:30`, if anybody knows. */
  readonly length: string;
}
