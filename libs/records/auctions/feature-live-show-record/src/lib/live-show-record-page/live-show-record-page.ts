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
  LiveShowLoader,
  LiveShowRepository,
} from '@marketplace/entities/live-show/data-access';
import { LiveShow, LiveShowDraft } from '@marketplace/entities/live-show/model';
import {
  LiveShowCard,
  LiveShowHighlight,
  LiveShowInspector,
  LiveShowLabel,
  LiveShowTile,
  LiveShowTitlePipe,
} from '@marketplace/entities/live-show/ui';

/** One record: live show, the way it looks across the market. */
@Component({
  selector: 'records-live-show-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LiveShowCard,
    LiveShowHighlight,
    LiveShowInspector,
    LiveShowLabel,
    LiveShowTile,
    LiveShowTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './live-show-record-page.html',
  styleUrl: './live-show-record-page.scss',
})
export class LiveShowRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(LiveShowRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(LiveShowLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Live show',
      description: 'One record: live show.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<LiveShow>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<LiveShowDraft>),
    );
    this.record.reload();
  }
}
