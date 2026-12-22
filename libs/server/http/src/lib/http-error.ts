import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ApiError } from '@marketplace/core/api/util';

/** A refusal with a reason people may read. Anything else becomes a plain 500. */
export class HttpError extends Error {
  override readonly name = 'HttpError';

  constructor(
    readonly statusCode: number,
    message: string,
  ) {
    super(message);
  }
}

/** What a source may tell people: it is missing, impossible, too late or wrong. */
const FROM_SOURCES = [404, 405, 409, 422];

/** What Fastify refuses by itself, in our words. */
const REFUSED: Readonly<Record<number, string>> = {
  400: "We can't read that",
  413: 'That is too much at once',
  415: "We can't read this kind of file",
};

/** Always JSON, and never a stack trace or the words of another system. */
export function sendError(
  error: FastifyError | HttpError | ApiError,
  request: FastifyRequest,
  reply: FastifyReply,
): void {
  const { status, message } = describe(error);
  if (status >= 500) request.log.error(error);
  void reply.code(status).send({ message });
}

export function sendMissing(_request: FastifyRequest, reply: FastifyReply) {
  void reply.code(404).send({ message: "This doesn't exist" });
}

function describe(error: FastifyError | HttpError | ApiError) {
  if (error instanceof HttpError) {
    return { status: error.statusCode, message: error.message };
  }
  if (error instanceof ApiError && FROM_SOURCES.includes(error.status)) {
    return { status: error.status, message: error.message };
  }
  const { statusCode = 500, validationContext } = error as FastifyError;
  // An address nobody has, such as `/markets/sneakers/unicorns`.
  const status = validationContext === 'params' ? 404 : statusCode;
  if (status === 404) return { status, message: "This doesn't exist" };
  return REFUSED[status]
    ? { status, message: REFUSED[status] }
    : { status: 500, message: 'Something went wrong on our side' };
}
