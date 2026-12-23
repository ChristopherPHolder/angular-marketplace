import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TimeEntryLoader,
  TimeEntryRepository,
} from '@marketplace/entities/time-entry/data-access';
import {
  TimeEntry,
  TimeEntryDraft,
} from '@marketplace/entities/time-entry/model';
import {
  TimeEntryCard,
  TimeEntryHighlight,
  TimeEntryInspector,
  TimeEntryLabel,
  TimeEntryTile,
  TimeEntryTitlePipe,
} from '@marketplace/entities/time-entry/ui';

/** One record: time entry, the way it looks across the market. */
@Component({
  selector: 'records-time-entry-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TimeEntryCard,
    TimeEntryHighlight,
    TimeEntryInspector,
    TimeEntryLabel,
    TimeEntryTile,
    TimeEntryTitlePipe,
  ],
  templateUrl: './time-entry-record-page.html',
  styleUrl: './time-entry-record-page.scss',
})
export class TimeEntryRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(TimeEntryRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(TimeEntryLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Time entry',
      description: 'One record: time entry.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<TimeEntry>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<TimeEntryDraft>),
    );
    this.record.reload();
  }
}
