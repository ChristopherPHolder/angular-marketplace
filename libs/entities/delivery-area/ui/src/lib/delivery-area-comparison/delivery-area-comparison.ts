import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** Up to four delivery areas next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-delivery-area-comparison',
  imports: [DeliveryAreaTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './delivery-area-comparison.html',
  styleUrl: './delivery-area-comparison.scss',
})
export class DeliveryAreaComparison {
  readonly deliveryAreas = input.required<readonly DeliveryArea[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.deliveryAreas()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.deliveryAreas().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    fee: [...this.compared()].sort(
      (a, b) => (b.fee?.amount ?? 0) - (a.fee?.amount ?? 0),
    )[0]?.id,
    freeFrom: [...this.compared()].sort(
      (a, b) => (b.freeFrom?.amount ?? 0) - (a.freeFrom?.amount ?? 0),
    )[0]?.id,
    leadDays: [...this.compared()].sort(
      (a, b) => (b.leadDays ?? 0) - (a.leadDays ?? 0),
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

  protected differs(field: keyof DeliveryArea): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
