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
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierCard,
  SupplierHighlight,
  SupplierInspector,
  SupplierLabel,
  SupplierTile,
  SupplierTitlePipe,
} from '@marketplace/entities/supplier/ui';

/** One record: supplier, the way it looks across the market. */
@Component({
  selector: 'records-supplier-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    SupplierCard,
    SupplierHighlight,
    SupplierInspector,
    SupplierLabel,
    SupplierTile,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-record-page.html',
  styleUrl: './supplier-record-page.scss',
})
export class SupplierRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(SupplierRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(SupplierLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Supplier',
      description: 'One record: supplier.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Supplier>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<SupplierDraft>),
    );
    this.record.reload();
  }
}
