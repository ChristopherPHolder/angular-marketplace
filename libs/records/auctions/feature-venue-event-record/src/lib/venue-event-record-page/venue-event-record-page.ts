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
  VenueEventLoader,
  VenueEventRepository,
} from '@marketplace/entities/venue-event/data-access';
import {
  VenueEvent,
  VenueEventDraft,
} from '@marketplace/entities/venue-event/model';
import {
  VenueEventCard,
  VenueEventHighlight,
  VenueEventInspector,
  VenueEventLabel,
  VenueEventTile,
  VenueEventTitlePipe,
} from '@marketplace/entities/venue-event/ui';

/** One record: event, the way it looks across the market. */
@Component({
  selector: 'records-venue-event-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    VenueEventCard,
    VenueEventHighlight,
    VenueEventInspector,
    VenueEventLabel,
    VenueEventTile,
    VenueEventTitlePipe,
  ],
  templateUrl: './venue-event-record-page.html',
  styleUrl: './venue-event-record-page.scss',
})
export class VenueEventRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(VenueEventRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(VenueEventLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Event',
      description: 'One record: event.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<VenueEvent>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<VenueEventDraft>),
    );
    this.record.reload();
  }
}
