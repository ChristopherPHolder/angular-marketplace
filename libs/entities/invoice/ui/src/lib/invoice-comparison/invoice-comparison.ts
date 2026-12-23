import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  INVOICE_KIND_OPTIONS,
  Invoice,
} from '@marketplace/entities/invoice/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** Up to four invoices next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-invoice-comparison',
  imports: [
    DatePipe,
    InvoiceTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './invoice-comparison.html',
  styleUrl: './invoice-comparison.scss',
})
export class InvoiceComparison {
  readonly invoices = input.required<readonly Invoice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.invoices()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.invoices().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    net: [...this.compared()].sort(
      (a, b) => (b.net?.amount ?? 0) - (a.net?.amount ?? 0),
    )[0]?.id,
    tax: [...this.compared()].sort(
      (a, b) => (b.tax?.amount ?? 0) - (a.tax?.amount ?? 0),
    )[0]?.id,
    total: [...this.compared()].sort(
      (a, b) => (b.total?.amount ?? 0) - (a.total?.amount ?? 0),
    )[0]?.id,
    taxRate: [...this.compared()].sort(
      (a, b) => (b.taxRate ?? 0) - (a.taxRate ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Invoice): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly INVOICE_KIND_OPTIONS = INVOICE_KIND_OPTIONS;
}
