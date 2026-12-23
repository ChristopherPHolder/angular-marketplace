import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  INVOICE_STATUSES,
  Invoice,
  nextInvoiceStatuses,
} from '@marketplace/entities/invoice/model';

/** Every status one invoice can have, where it is now and what may come next. */
@Component({
  selector: 'entity-invoice-flow',
  imports: [TextPipe],
  templateUrl: './invoice-flow.html',
  styleUrl: './invoice-flow.scss',
})
export class InvoiceFlow {
  readonly invoice = input.required<Invoice>();

  protected readonly looking = linkedSignal(() => this.invoice().status);
  protected readonly steps = computed(() => {
    const next = nextInvoiceStatuses(this.invoice());
    return INVOICE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.invoice().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextInvoiceStatuses({
      ...this.invoice(),
      status: this.looking(),
    });
    return INVOICE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
