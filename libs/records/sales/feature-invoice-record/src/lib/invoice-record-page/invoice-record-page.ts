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
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceCard,
  InvoiceHighlight,
  InvoiceInspector,
  InvoiceLabel,
  InvoiceTile,
  InvoiceTitlePipe,
} from '@marketplace/entities/invoice/ui';

/** One record: invoice, the way it looks across the market. */
@Component({
  selector: 'records-invoice-record-page',
  imports: [
    Alert,
    ErrorMessage,
    InvoiceCard,
    InvoiceHighlight,
    InvoiceInspector,
    InvoiceLabel,
    InvoiceTile,
    InvoiceTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './invoice-record-page.html',
  styleUrl: './invoice-record-page.scss',
})
export class InvoiceRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(InvoiceRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(InvoiceLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Invoice',
      description: 'One record: invoice.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Invoice>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<InvoiceDraft>),
    );
    this.record.reload();
  }
}
