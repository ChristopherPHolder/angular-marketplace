import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** Up to four consignments next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-consignment-comparison',
  imports: [
    ConsignmentTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './consignment-comparison.html',
  styleUrl: './consignment-comparison.scss',
})
export class ConsignmentComparison {
  readonly consignments = input.required<readonly Consignment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.consignments()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.consignments().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    estimate: [...this.compared()].sort(
      (a, b) => (b.estimate?.amount ?? 0) - (a.estimate?.amount ?? 0),
    )[0]?.id,
    reserve: [...this.compared()].sort(
      (a, b) => (b.reserve?.amount ?? 0) - (a.reserve?.amount ?? 0),
    )[0]?.id,
    commission: [...this.compared()].sort(
      (a, b) => (b.commission ?? 0) - (a.commission ?? 0),
    )[0]?.id,
    pieces: [...this.compared()].sort(
      (a, b) => (b.pieces ?? 0) - (a.pieces ?? 0),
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

  protected differs(field: keyof Consignment): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
