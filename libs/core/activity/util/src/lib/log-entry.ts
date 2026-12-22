/** One thing that happened, in the words of the page. */
export interface LogEntry {
  readonly id: string;
  readonly at: string;
  /** Nothing when it happened by itself. */
  readonly personName?: string;
  /** What it was, such as `Price changed`. */
  readonly label: string;
  /** What it was before, and what it is now, ready to read. */
  readonly from?: string;
  readonly to?: string;
  /** What the person wrote about it. */
  readonly text?: string;
}
