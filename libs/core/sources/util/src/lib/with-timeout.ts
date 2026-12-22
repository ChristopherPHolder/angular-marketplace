export class SourceTimeoutError extends Error {
  override readonly name = 'SourceTimeoutError';
}

/**
 * Gives up on work that takes too long, so one slow system can't hold up a page.
 * Pass the signal on to `fetch`, which then stops as well.
 *
 * @param what for the error, such as `listing from dealer-feed`
 */
export async function withTimeout<T>(
  work: (signal: AbortSignal) => Promise<T>,
  milliseconds: number,
  what: string,
): Promise<T> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooLate = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const error = new SourceTimeoutError(
        `No ${what} within ${milliseconds} ms`,
      );
      reject(error);
      controller.abort(error);
    }, milliseconds);
  });
  try {
    return await Promise.race([work(controller.signal), tooLate]);
  } finally {
    clearTimeout(timer);
  }
}
