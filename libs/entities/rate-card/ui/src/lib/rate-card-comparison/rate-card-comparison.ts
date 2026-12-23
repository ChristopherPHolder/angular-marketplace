import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RATE_CARD_ZONE_OPTIONS,
  RateCard,
} from '@marketplace/entities/rate-card/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** Up to four rate cards next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-rate-card-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RateCardTitlePipe,
    TextPipe,
  ],
  templateUrl: './rate-card-comparison.html',
  styleUrl: './rate-card-comparison.scss',
})
export class RateCardComparison {
  readonly rateCards = input.required<readonly RateCard[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.rateCards()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.rateCards().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    base: [...this.compared()].sort(
      (a, b) => (b.base?.amount ?? 0) - (a.base?.amount ?? 0),
    )[0]?.id,
    perKilo: [...this.compared()].sort(
      (a, b) => (b.perKilo?.amount ?? 0) - (a.perKilo?.amount ?? 0),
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

  protected differs(field: keyof RateCard): boolean {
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
  protected readonly RATE_CARD_ZONE_OPTIONS = RATE_CARD_ZONE_OPTIONS;
}
