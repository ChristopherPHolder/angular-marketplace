import { ApiError } from '@marketplace/core/api/util';

export type AuthenticationProblem =
  /** Never which of the two: that would tell strangers who has an account here. */
  'wrong-credentials' | 'too-many-attempts' | 'unavailable';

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
const WRONG_CREDENTIALS = [400, 401, 404, 422];

function problemOf(error: unknown): AuthenticationProblem {
  if (!(error instanceof ApiError)) return 'unavailable';
  if (error.status === 429) return 'too-many-attempts';
  return WRONG_CREDENTIALS.includes(error.status)
    ? 'wrong-credentials'
    : 'unavailable';
}
