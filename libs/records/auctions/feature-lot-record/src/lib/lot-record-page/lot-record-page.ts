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
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';
import {
  LotCard,
  LotHighlight,
  LotInspector,
  LotLabel,
  LotTile,
  LotTitlePipe,
} from '@marketplace/entities/lot/ui';

/** One record: lot, the way it looks across the market. */
@Component({
  selector: 'records-lot-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    LotCard,
    LotHighlight,
    LotInspector,
    LotLabel,
    LotTile,
    LotTitlePipe,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './lot-record-page.html',
  styleUrl: './lot-record-page.scss',
})
export class LotRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(LotRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(LotLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Lot',
      description: 'One record: lot.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Lot>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<LotDraft>),
    );
    this.record.reload();
  }
}
