import {
  AuthenticationError,
  AuthenticationProblem,
} from '@marketplace/core/authentication/util';

const EXPLANATIONS: Readonly<Record<AuthenticationProblem, string>> = {
  // Never which of the two. That would tell strangers who has an account.
  'wrong-credentials': 'That doesn’t match. Have another look.',
  'too-many-attempts': 'Too many attempts. Wait a few minutes and try again.',
  expired: 'That took too long. Start again from the beginning.',
  elsewhere: 'This market keeps its accounts somewhere else. Ask us for one.',
  unavailable: 'We couldn’t reach our server. Try again.',
};

/** For an `Attempt`: what to tell somebody who couldn't get in. */
export function explainAccess(error: unknown): string {
  const problem =
    error instanceof AuthenticationError ? error.problem : 'unavailable';
  return EXPLANATIONS[problem];
}
