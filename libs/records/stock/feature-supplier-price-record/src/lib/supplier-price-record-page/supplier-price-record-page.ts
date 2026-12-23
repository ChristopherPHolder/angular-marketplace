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
  SupplierPriceLoader,
  SupplierPriceRepository,
} from '@marketplace/entities/supplier-price/data-access';
import {
  SupplierPrice,
  SupplierPriceDraft,
} from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceCard,
  SupplierPriceHighlight,
  SupplierPriceInspector,
  SupplierPriceLabel,
  SupplierPriceTitlePipe,
} from '@marketplace/entities/supplier-price/ui';

/** One record: supplier price, the way it looks across the market. */
@Component({
  selector: 'records-supplier-price-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    SupplierPriceCard,
    SupplierPriceHighlight,
    SupplierPriceInspector,
    SupplierPriceLabel,
    SupplierPriceTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-price-record-page.html',
  styleUrl: './supplier-price-record-page.scss',
})
export class SupplierPriceRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(SupplierPriceRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(SupplierPriceLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Supplier price',
      description: 'One record: supplier price.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<SupplierPrice>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<SupplierPriceDraft>),
    );
    this.record.reload();
  }
}
