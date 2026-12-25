import type { ApiRequest } from './api-request';

/** Whose turn it is when it didn't work: theirs for a 4, ours for a 5. */
export function apiRequestResult({
  statusCode,
}: Pick<ApiRequest, 'statusCode'>): 'fine' | 'their-mistake' | 'our-mistake' {
  if (statusCode < 400) return 'fine';
  return statusCode < 500 ? 'their-mistake' : 'our-mistake';
}
