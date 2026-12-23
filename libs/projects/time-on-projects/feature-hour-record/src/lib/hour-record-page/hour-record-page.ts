import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TimeEntry,
  TimeEntryStatus,
  timeEntryTitle,
} from '@marketplace/entities/time-entry/model';
import {
  TimeEntryHighlight,
  TimeEntryInspector,
  TimeEntryLabel,
  TimeEntryTile,
  TimeEntryTitlePipe,
} from '@marketplace/entities/time-entry/ui';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';
import { HourRecordPageFacts } from '../hour-record-page-facts/hour-record-page-facts';
import { HourRecordPageStory } from '../hour-record-page-story/hour-record-page-story';

/** What was done, when, and for how long. */
@Component({
  selector: 'projects-hour-record-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    HourRecordPageFacts,
    HourRecordPageStory,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    TimeEntryHighlight,
    TimeEntryInspector,
    TimeEntryLabel,
    TimeEntryTile,
    TimeEntryTitlePipe,
  ],
  templateUrl: './hour-record-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class HourRecordPage {
  private readonly store = inject(TimeOnProjectsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('projects.time-on-projects.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly timeEntry = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const timeEntry = this.timeEntry.hasValue()
      ? this.timeEntry.value()
      : undefined;
    return [
      { label: 'Clocked in', at: timeEntry?.startedAt },
      { label: 'Clocked out', at: timeEntry?.endedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.timeEntry.hasValue() &&
    this.permissions.can('projects.time-on-projects.manage')
      ? this.store.steps(this.timeEntry.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const timeEntry = this.timeEntry.hasValue()
        ? this.timeEntry.value()
        : undefined;
      return {
        title: timeEntry ? timeEntryTitle(timeEntry) : 'Hour record',
        description: timeEntry?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: TimeEntryStatus): Promise<void> {
    const timeEntry = this.timeEntry.value();
    if (!timeEntry) return;
    await this.moving.run(async () =>
      this.timeEntry.set(await this.store.move(timeEntry, status)),
    );
  }
  protected async save(changes: Partial<TimeEntry>): Promise<void> {
    const timeEntry = this.timeEntry.value();
    if (!timeEntry) return;
    await this.saving.run(async () =>
      this.timeEntry.set(await this.store.change(timeEntry.id, changes)),
    );
  }
}
