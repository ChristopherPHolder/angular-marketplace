import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  TimeEntry,
  TimeEntryDraft,
} from '@marketplace/entities/time-entry/model';
import {
  TimeEntryLoader,
  TimeEntryRepository,
} from '@marketplace/entities/time-entry/data-access';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';

/** The hours somebody worked. */
@Service()
export class TimeClockStore extends KindStore<TimeEntry, TimeEntryDraft> {
  protected readonly domain = 'staff/time-clock';
  protected readonly loader = inject(TimeEntryLoader);
  protected readonly repository = inject(TimeEntryRepository);
  protected override readonly moves = ['approved', 'rejected'] as const;
  protected override readonly leavesTracesIn = [inject(ShiftsStore)];
}
