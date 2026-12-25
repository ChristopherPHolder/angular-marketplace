import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { TimeEntry } from '@marketplace/entities/time-entry/model';
import { TimeEntryRepository } from './time-entry-repository';

/** Loads time entries for a page, and follows what is asked for. */
@Service()
export class TimeEntryLoader extends KindLoader<TimeEntry> {
  protected readonly repository = inject(TimeEntryRepository);
}
