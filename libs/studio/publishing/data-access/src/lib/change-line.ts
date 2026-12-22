/** One thing that is different. Without `before` it is new, without `after` it goes. */
export interface ChangeLine {
  readonly what: string;
  readonly before?: string;
  readonly after?: string;
}
