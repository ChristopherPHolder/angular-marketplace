import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { TimeEntryRepository } from '@marketplace/entities/time-entry/data-access';
import {
  TimeEntry,
  TimeEntryDraft,
  TIME_ENTRY_KIND,
} from '@marketplace/entities/time-entry/model';
import { timeEntryMother } from './time-entry.mother';

/** Keeps time entries in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class TimeEntryRepositoryFake extends KindRepositoryFake<
  TimeEntry,
  TimeEntryDraft
> {
  readonly kind = TIME_ENTRY_KIND;
  protected readonly mother = timeEntryMother;
}

export function provideTimeEntryRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TimeEntryRepositoryFake,
    { provide: TimeEntryRepository, useExisting: TimeEntryRepositoryFake },
  ]);
}
