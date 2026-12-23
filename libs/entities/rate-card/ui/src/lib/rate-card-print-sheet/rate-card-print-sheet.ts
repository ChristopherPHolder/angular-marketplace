import { Component, input } from '@angular/core';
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

import { RateCardLabel } from '../rate-card-label/rate-card-label';
import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** One rate card on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-rate-card-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    RateCardLabel,
    RateCardTitlePipe,
    TextPipe,
  ],
  templateUrl: './rate-card-print-sheet.html',
  styleUrl: './rate-card-print-sheet.scss',
})
export class RateCardPrintSheet {
  readonly rateCard = input.required<RateCard>();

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
