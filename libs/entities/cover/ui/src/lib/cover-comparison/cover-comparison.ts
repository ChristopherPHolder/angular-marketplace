import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CoverTitlePipe } from '../cover-title-pipe';

/** Up to four covers next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-cover-comparison',
  imports: [CoverTitlePipe, DatePipe, MarketLink, MoneyPipe, TextPipe],
  templateUrl: './cover-comparison.html',
  styleUrl: './cover-comparison.scss',
})
export class CoverComparison {
  readonly covers = input.required<readonly Cover[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.covers()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.covers().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    premium: [...this.compared()].sort(
      (a, b) => (b.premium?.amount ?? 0) - (a.premium?.amount ?? 0),
    )[0]?.id,
    insured: [...this.compared()].sort(
      (a, b) => (b.insured?.amount ?? 0) - (a.insured?.amount ?? 0),
    )[0]?.id,
    excess: [...this.compared()].sort(
      (a, b) => (b.excess?.amount ?? 0) - (a.excess?.amount ?? 0),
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

  protected differs(field: keyof Cover): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
