export class ApiError extends Error {
  override readonly name = 'ApiError';

  constructor(
    /** The HTTP status, or 0 when there was no answer. */
    readonly status: number,
    message: string,
  ) {
    super(message);
  }

  get isMissing(): boolean {
    return this.status === 404;
  }

  /** Whether trying the same again could help. */
  get isTemporary(): boolean {
    return this.status === 0 || this.status === 429 || this.status >= 502;
  }
}
