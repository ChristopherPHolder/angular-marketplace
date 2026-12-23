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
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Invoice,
  InvoiceStatus,
  invoiceTitle,
} from '@marketplace/entities/invoice/model';
import {
  InvoiceInspector,
  InvoiceLabel,
  InvoiceTile,
  InvoiceTitlePipe,
} from '@marketplace/entities/invoice/ui';
import { ReceivablesStore } from '@marketplace/finance/receivables/data-access';
import { OpenInvoicePageFacts } from '../open-invoice-page-facts/open-invoice-page-facts';
import { OpenInvoicePageStory } from '../open-invoice-page-story/open-invoice-page-story';

/** What it is for, when it is due, and what happened so far. */
@Component({
  selector: 'finance-open-invoice-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    InvoiceInspector,
    InvoiceLabel,
    InvoiceTile,
    InvoiceTitlePipe,
    LoadFailure,
    LoadingState,
    Moments,
    MoneyPipe,
    NextSteps,
    OpenInvoicePageFacts,
    OpenInvoicePageStory,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './open-invoice-page.html',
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
    .amount {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
  `,
})
export class OpenInvoicePage {
  private readonly store = inject(ReceivablesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('finance.receivables.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly invoice = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const invoice = this.invoice.hasValue() ? this.invoice.value() : undefined;
    return [
      { label: 'Issued', at: invoice?.issuedAt },
      { label: 'Due', at: invoice?.dueAt },
      { label: 'Paid on', at: invoice?.paidAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.invoice.hasValue() &&
    this.permissions.can('finance.receivables.manage')
      ? this.store.steps(this.invoice.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const invoice = this.invoice.hasValue()
        ? this.invoice.value()
        : undefined;
      return {
        title: invoice ? invoiceTitle(invoice) : 'Open invoice',
        description:
          'What it is for, when it is due, and what happened so far.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: InvoiceStatus): Promise<void> {
    const invoice = this.invoice.value();
    if (!invoice) return;
    await this.moving.run(async () =>
      this.invoice.set(await this.store.move(invoice, status)),
    );
  }
  protected async save(changes: Partial<Invoice>): Promise<void> {
    const invoice = this.invoice.value();
    if (!invoice) return;
    await this.saving.run(async () =>
      this.invoice.set(await this.store.change(invoice.id, changes)),
    );
  }
}
