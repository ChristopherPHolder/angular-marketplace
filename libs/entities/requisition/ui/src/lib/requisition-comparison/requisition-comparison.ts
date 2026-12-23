import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** Up to four requisitions next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-requisition-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RequisitionTitlePipe,
    TextPipe,
  ],
  templateUrl: './requisition-comparison.html',
  styleUrl: './requisition-comparison.scss',
})
export class RequisitionComparison {
  readonly requisitions = input.required<readonly Requisition[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.requisitions()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.requisitions().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    unitPrice: [...this.compared()].sort(
      (a, b) => (b.unitPrice?.amount ?? 0) - (a.unitPrice?.amount ?? 0),
    )[0]?.id,
    quantity: [...this.compared()].sort(
      (a, b) => (b.quantity ?? 0) - (a.quantity ?? 0),
    )[0]?.id,
    total: [...this.compared()].sort(
      (a, b) => (b.total?.amount ?? 0) - (a.total?.amount ?? 0),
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

  protected differs(field: keyof Requisition): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
