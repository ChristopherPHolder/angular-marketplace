import { Component, input, signal } from '@angular/core';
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

/** Everything about one rate card beside a list, in groups that fold. */
@Component({
  selector: 'entity-rate-card-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, RateCardTitlePipe, TextPipe],
  templateUrl: './rate-card-detail-panel.html',
  styleUrl: './rate-card-detail-panel.scss',
})
export class RateCardDetailPanel {
  readonly rateCard = input.required<RateCard>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RATE_CARD_ZONE_OPTIONS = RATE_CARD_ZONE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.rateCard().id);
    this.copied.set(true);
  }
}
