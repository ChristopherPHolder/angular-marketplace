import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RATE_CARD_STATUSES,
  RATE_CARD_ZONE_OPTIONS,
  RateCard,
} from '@marketplace/entities/rate-card/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** Rate cards in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-rate-card-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RateCardTitlePipe,
    TextPipe,
  ],
  templateUrl: './rate-card-board.html',
  styleUrl: './rate-card-board.scss',
})
export class RateCardBoard {
  readonly rateCards = input.required<readonly RateCard[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    RATE_CARD_STATUSES.map((status) => {
      const all = this.rateCards().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.base?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.rateCards().find((one) => one.base)?.base?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RATE_CARD_ZONE_OPTIONS = RATE_CARD_ZONE_OPTIONS;
}
