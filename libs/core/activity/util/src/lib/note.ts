/** What somebody wrote down for their own side. */
export interface Note {
  readonly id: string;
  readonly at: string;
  readonly personName: string;
  readonly text: string;
  /** Only those can be removed. */
  readonly isMine: boolean;
}
