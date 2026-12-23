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

/** Rate cards in the order of valid from, month by month. */
@Component({
  selector: 'entity-rate-card-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RateCardTitlePipe,
    TextPipe,
  ],
  templateUrl: './rate-card-timeline.html',
  styleUrl: './rate-card-timeline.scss',
})
export class RateCardTimeline {
  readonly rateCards = input.required<readonly RateCard[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.rateCards()
      .filter((one) => one.validFrom)
      .sort((a, b) => (a.validFrom ?? '').localeCompare(b.validFrom ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, RateCard[]>();
    for (const one of dated) {
      const month = (one.validFrom ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RATE_CARD_ZONE_OPTIONS = RATE_CARD_ZONE_OPTIONS;
}
