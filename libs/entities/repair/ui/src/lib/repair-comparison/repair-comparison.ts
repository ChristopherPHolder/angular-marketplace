import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RepairTitlePipe } from '../repair-title-pipe';

/** Up to four repairs next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-repair-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RepairTitlePipe,
    TextPipe,
  ],
  templateUrl: './repair-comparison.html',
  styleUrl: './repair-comparison.scss',
})
export class RepairComparison {
  readonly repairs = input.required<readonly Repair[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.repairs()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.repairs().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    estimate: [...this.compared()].sort(
      (a, b) => (b.estimate?.amount ?? 0) - (a.estimate?.amount ?? 0),
    )[0]?.id,
    cost: [...this.compared()].sort(
      (a, b) => (b.cost?.amount ?? 0) - (a.cost?.amount ?? 0),
    )[0]?.id,
    minutesWorked: [...this.compared()].sort(
      (a, b) => (b.minutesWorked ?? 0) - (a.minutesWorked ?? 0),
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

  protected differs(field: keyof Repair): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
