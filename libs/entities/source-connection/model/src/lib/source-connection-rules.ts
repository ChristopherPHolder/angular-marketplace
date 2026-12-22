import type { SourceConnection } from './source-connection';
import type { SourceConnectionStatus } from './source-connection-options';

/** What to call one, in a list or a page title. */
export function sourceConnectionTitle(
  sourceConnection: SourceConnection,
): string {
  return sourceConnection.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<SourceConnectionStatus, readonly SourceConnectionStatus[]>
> = {
  setup: ['connected', 'off'],
  connected: ['failing', 'off'],
  failing: ['connected', 'off'],
  off: ['connected'],
};

const OPEN: readonly SourceConnectionStatus[] = ['setup', 'failing'];

export function nextSourceConnectionStatuses({
  status,
}: Pick<SourceConnection, 'status'>): readonly SourceConnectionStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canSourceConnectionBecome(
  { status }: Pick<SourceConnection, 'status'>,
  next: SourceConnectionStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isSourceConnectionOpen({
  status,
}: Pick<SourceConnection, 'status'>): boolean {
  return OPEN.includes(status);
}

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
