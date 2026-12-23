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
  RecallLoader,
  RecallRepository,
} from '@marketplace/entities/recall/data-access';
import { Recall, RecallDraft } from '@marketplace/entities/recall/model';
import {
  RecallCard,
  RecallHighlight,
  RecallInspector,
  RecallLabel,
  RecallTitlePipe,
} from '@marketplace/entities/recall/ui';

/** One record: recall, the way it looks across the market. */
@Component({
  selector: 'records-recall-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RecallCard,
    RecallHighlight,
    RecallInspector,
    RecallLabel,
    RecallTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './recall-record-page.html',
  styleUrl: './recall-record-page.scss',
})
export class RecallRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(RecallRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(RecallLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Recall',
      description: 'One record: recall.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Recall>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<RecallDraft>),
    );
    this.record.reload();
  }
}
