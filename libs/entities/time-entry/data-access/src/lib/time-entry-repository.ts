import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  TimeEntry,
  TimeEntryDraft,
  TIME_ENTRY_KIND,
} from '@marketplace/entities/time-entry/model';

/** The time entries of the current market, from our own backend. */
@Service()
export class TimeEntryRepository extends KindRepository<
  TimeEntry,
  TimeEntryDraft
> {
  readonly kind = TIME_ENTRY_KIND;
}
