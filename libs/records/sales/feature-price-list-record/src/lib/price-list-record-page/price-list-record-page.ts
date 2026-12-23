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
  PriceListLoader,
  PriceListRepository,
} from '@marketplace/entities/price-list/data-access';
import {
  PriceList,
  PriceListDraft,
} from '@marketplace/entities/price-list/model';
import {
  PriceListCard,
  PriceListHighlight,
  PriceListInspector,
  PriceListLabel,
  PriceListTile,
  PriceListTitlePipe,
} from '@marketplace/entities/price-list/ui';

/** One record: price list, the way it looks across the market. */
@Component({
  selector: 'records-price-list-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PriceListCard,
    PriceListHighlight,
    PriceListInspector,
    PriceListLabel,
    PriceListTile,
    PriceListTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './price-list-record-page.html',
  styleUrl: './price-list-record-page.scss',
})
export class PriceListRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(PriceListRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(PriceListLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Price list',
      description: 'One record: price list.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<PriceList>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<PriceListDraft>),
    );
    this.record.reload();
  }
}
