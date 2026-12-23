import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Carrier } from '@marketplace/entities/carrier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CarrierTitlePipe } from '../carrier-title-pipe';

/** Up to four carriers next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-carrier-comparison',
  imports: [CarrierTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './carrier-comparison.html',
  styleUrl: './carrier-comparison.scss',
})
export class CarrierComparison {
  readonly carriers = input.required<readonly Carrier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.carriers()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.carriers().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    maxWeight: [...this.compared()].sort(
      (a, b) => (b.maxWeight ?? 0) - (a.maxWeight ?? 0),
    )[0]?.id,
    onTime: [...this.compared()].sort(
      (a, b) => (b.onTime ?? 0) - (a.onTime ?? 0),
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

  protected differs(field: keyof Carrier): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
