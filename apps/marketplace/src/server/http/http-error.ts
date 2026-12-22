import { ErrorRequestHandler, RequestHandler } from 'express';

/** A refusal with a reason people may read. Anything else becomes a plain 500. */
export class HttpError extends Error {
  override readonly name = 'HttpError';

  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Express 4 doesn't notice when a promise is rejected. */
export function answer(
  handle: (...args: Parameters<RequestHandler>) => Promise<unknown>,
): RequestHandler {
  return (request, response, next) => {
    handle(request, response, next).catch(next);
  };
}

/** Always JSON, and never a stack trace or the words of another system. */
export const answerErrors: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  next,
) => {
  if (response.headersSent) return next(error);
  const { status, message } = describe(error);
  if (status >= 500) console.error('[api]', error);
  response.status(status).json({ message });
};

function describe(error: unknown): { status: number; message: string } {
  if (error instanceof HttpError) return error;
  // What `express.json()` throws for a body that is too large or no JSON.
  const status = (error as { status?: unknown } | null)?.status;
  if (status === 413) return { status, message: 'That is too much at once' };
  if (status === 400) return { status, message: "We can't read that" };
  return { status: 500, message: 'Something went wrong on our side' };
}
