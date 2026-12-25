import type { Report } from './report';

/** Why it can't be like this. */
export function reportProblem({
  status,
  summary,
}: Pick<Report, 'status' | 'summary'>): string | undefined {
  return status === 'published' && !summary
    ? 'Say what it shows first'
    : undefined;
}
