import { Component, computed, input } from '@angular/core';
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

import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** All rate cards as one table for paper, with sums below. */
@Component({
  selector: 'entity-rate-card-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, RateCardTitlePipe, TextPipe],
  templateUrl: './rate-card-list-sheet.html',
  styleUrl: './rate-card-list-sheet.scss',
})
export class RateCardListSheet {
  readonly rateCards = input.required<readonly RateCard[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.rateCards();
    return {
      base: all.reduce((total, one) => total + (one.base?.amount ?? 0), 0),
      perKilo: all.reduce(
        (total, one) => total + (one.perKilo?.amount ?? 0),
        0,
      ),
      leadDays: all.reduce((total, one) => total + (one.leadDays ?? 0), 0),
    };
  });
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

  protected print(): void {
    globalThis.print?.();
  }
}
