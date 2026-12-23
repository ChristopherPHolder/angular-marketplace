import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { TimeEntrySource } from '@marketplace/entities/time-entry/contract';
import {
  TimeEntry,
  TimeEntryDraft,
  canTimeEntryBecome,
  timeEntryTitle,
  selectTimeEntries,
  timeEntryProblem,
} from '@marketplace/entities/time-entry/model';

import { TimeEntryRecord, makeTimeEntries } from './make-time-entries';

/** Time entries that live in memory. What people change stays until the server stops. */
export function createDemoTimeEntrySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): TimeEntrySource {
  const demo = connection.market(market);

  const settle = (item: TimeEntryRecord): TimeEntry => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<TimeEntry>(
    'time-entry',
    timeEntryTitle,
    (start, chance) => makeTimeEntries(start, chance).map(settle),
  );

  return demoSource<TimeEntry, TimeEntryDraft, TimeEntryRecord>({
    label: 'time entry',
    table,
    select: selectTimeEntries,
    begin: (draft, id) => ({ status: 'running', ...draft, id }),
    settle,

    canBecome: canTimeEntryBecome,
    problem: (after) => timeEntryProblem(after),
  });
}
