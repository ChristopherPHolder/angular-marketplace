import {
  Component,
  ElementRef,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { Invoice } from '@marketplace/core/documents/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { isInvoiceOverdue } from '@marketplace/entities/invoice/model';
import { InvoicesStore } from '@marketplace/orders/invoices/data-access';
import { invoicePaper } from '@marketplace/orders/invoices/util';

/** One invoice, the way it comes out of the printer. */
@Component({
  selector: 'orders-invoice-page',
  imports: [
    Alert,
    Button,
    DatePipe,
    Icon,
    Invoice,
    LoadFailure,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './invoice-page.html',
  styles: `
    .paper {
      overflow-x: auto;
    }
    .buttons {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 5);
    }
  `,
})
export class InvoicePage {
  private readonly store = inject(InvoicesStore);
  private readonly printer = inject(DocumentPrinter);
  private readonly texts = inject(Texts);
  private readonly sheet = viewChild('sheet', { read: ElementRef });

  protected readonly id = injectRouteId();
  protected readonly invoice = this.store.one(this.id);
  private readonly found = computed(() =>
    this.invoice.hasValue() ? this.invoice.value() : undefined,
  );
  protected readonly paper = computed(() => {
    const invoice = this.found();
    return invoice && invoicePaper(invoice);
  });
  protected readonly isLate = computed(() => {
    const invoice = this.found();
    return invoice !== undefined && isInvoiceOverdue(invoice);
  });

  constructor() {
    describePage(() => ({ title: 'Invoice', isPrivate: true }));
  }

  protected print(): void {
    const sheet = this.sheet()?.nativeElement;
    const number = this.found()?.number ?? '';
    if (sheet) {
      this.printer.print(
        sheet,
        this.texts.text('Invoice {number}', { number }),
      );
    }
  }
}
