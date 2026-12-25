import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  TimeEntry,
  TimeEntryDraft,
} from '@marketplace/entities/time-entry/model';
import {
  TimeEntryLoader,
  TimeEntryRepository,
} from '@marketplace/entities/time-entry/data-access';
import { ProjectLoader } from '@marketplace/entities/project/data-access';

/** Hours spent, checked and added up. */
@Service()
export class TimeOnProjectsStore extends KindStore<TimeEntry, TimeEntryDraft> {
  protected readonly domain = 'projects/time-on-projects';
  protected readonly loader = inject(TimeEntryLoader);
  protected readonly repository = inject(TimeEntryRepository);
  protected override readonly moves = ['approved', 'rejected'] as const;
  readonly projects = moreOf(ProjectLoader);
  readonly project = oneOf(ProjectLoader);
}
