import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TillTitlePipe } from '../till-title-pipe';

/** Up to four tills next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-till-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    TillTitlePipe,
  ],
  templateUrl: './till-comparison.html',
  styleUrl: './till-comparison.scss',
})
export class TillComparison {
  readonly tills = input.required<readonly Till[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.tills()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.tills().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    float: [...this.compared()].sort(
      (a, b) => (b.float?.amount ?? 0) - (a.float?.amount ?? 0),
    )[0]?.id,
    expected: [...this.compared()].sort(
      (a, b) => (b.expected?.amount ?? 0) - (a.expected?.amount ?? 0),
    )[0]?.id,
    counted: [...this.compared()].sort(
      (a, b) => (b.counted?.amount ?? 0) - (a.counted?.amount ?? 0),
    )[0]?.id,
    sales: [...this.compared()].sort(
      (a, b) => (b.sales ?? 0) - (a.sales ?? 0),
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

  protected differs(field: keyof Till): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
