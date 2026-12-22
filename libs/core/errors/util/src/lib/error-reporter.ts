/** Takes errors that people can carry on after. `core/errors/data-access` provides it. */
export abstract class ErrorReporter {
  /** @param where what was going on, such as `widget listing/details/gallery` */
  abstract report(error: unknown, where: string): void;
}

/** Something readable, whatever was thrown. */
export function messageOf(error: unknown): string {
  if (error instanceof Error) return error.message;
  return typeof error === 'string' ? error : 'Unknown error';
}
