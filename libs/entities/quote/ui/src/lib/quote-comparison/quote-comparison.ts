import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { QUOTE_KIND_OPTIONS, Quote } from '@marketplace/entities/quote/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuoteTitlePipe } from '../quote-title-pipe';

/** Up to four quotes next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-quote-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    QuoteTitlePipe,
    TextPipe,
  ],
  templateUrl: './quote-comparison.html',
  styleUrl: './quote-comparison.scss',
})
export class QuoteComparison {
  readonly quotes = input.required<readonly Quote[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.quotes()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.quotes().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    total: [...this.compared()].sort(
      (a, b) => (b.total?.amount ?? 0) - (a.total?.amount ?? 0),
    )[0]?.id,
    monthly: [...this.compared()].sort(
      (a, b) => (b.monthly?.amount ?? 0) - (a.monthly?.amount ?? 0),
    )[0]?.id,
    interest: [...this.compared()].sort(
      (a, b) => (b.interest ?? 0) - (a.interest ?? 0),
    )[0]?.id,
    months: [...this.compared()].sort(
      (a, b) => (b.months ?? 0) - (a.months ?? 0),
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

  protected differs(field: keyof Quote): boolean {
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
  protected readonly QUOTE_KIND_OPTIONS = QUOTE_KIND_OPTIONS;
}
