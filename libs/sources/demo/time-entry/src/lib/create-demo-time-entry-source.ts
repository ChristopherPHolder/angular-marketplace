import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  TIME_ENTRY_KIND,
  TimeEntry,
  TimeEntryDraft,
  timeEntryProblem,
} from '@marketplace/entities/time-entry/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { TimeEntryRecord, makeTimeEntries } from './make-time-entries';

/** Time entries that live in memory. What people change stays until the server stops. */
export function createDemoTimeEntrySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<TimeEntry, TimeEntryDraft> {
  const demo = connection.market(market);

  const settle = (item: TimeEntryRecord): TimeEntry => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(TIME_ENTRY_KIND, makeTimeEntries, settle);

  return demoSource<TimeEntry, TimeEntryDraft, TimeEntryRecord>({
    kind: TIME_ENTRY_KIND,
    table,
    begin: (draft, id) => ({ status: 'running', ...draft, id }),
    settle,
    problem: (after) => timeEntryProblem(after),
  });
}
