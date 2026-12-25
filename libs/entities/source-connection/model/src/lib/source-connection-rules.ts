import type { SourceConnection } from './source-connection';

/** What a traffic light would show. */
export function connectionHealth({
  status,
  successRate,
  milliseconds,
}: Pick<SourceConnection, 'status' | 'successRate' | 'milliseconds'>):
  | 'good'
  | 'slow'
  | 'bad'
  | 'off' {
  if (status === 'off' || status === 'setup') return 'off';
  if (status === 'failing' || successRate < 90) return 'bad';
  return milliseconds > 1000 || successRate < 98 ? 'slow' : 'good';
}
