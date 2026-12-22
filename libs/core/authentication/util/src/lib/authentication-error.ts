import { ApiError } from '@marketplace/core/api/util';

export type AuthenticationProblem =
  /** Never which of the two: that would tell strangers who has an account here. */
  | 'wrong-credentials'
  | 'too-many-attempts'
  /** Too long ago: they start again, or confirm it's them once more. */
  | 'expired'
  /** This market lets somebody else keep its accounts. */
  | 'elsewhere'
  | 'unavailable';

/** Why somebody couldn't sign in or confirm it's them, in terms a page can explain. */
export class AuthenticationError extends Error {
  override readonly name = 'AuthenticationError';

  constructor(readonly problem: AuthenticationProblem) {
    super(problem);
  }
}

export function toAuthenticationError(error: unknown): AuthenticationError {
  return new AuthenticationError(problemOf(error));
}

/** Includes 404: an account that doesn't exist mustn't look any different. */
const PROBLEMS: Readonly<Record<number, AuthenticationProblem>> = {
  400: 'wrong-credentials',
  401: 'wrong-credentials',
  403: 'expired',
  404: 'wrong-credentials',
  405: 'elsewhere',
  410: 'expired',
  422: 'wrong-credentials',
  429: 'too-many-attempts',
};

function problemOf(error: unknown): AuthenticationProblem {
  return error instanceof ApiError
    ? (PROBLEMS[error.status] ?? 'unavailable')
    : 'unavailable';
}
