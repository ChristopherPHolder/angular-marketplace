import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  RATE_CARD_ZONE_OPTIONS,
  RateCard,
  rateCardOption,
} from '@marketplace/entities/rate-card/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RateCardLabel } from '../rate-card-label/rate-card-label';
import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-rate-card-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RateCardLabel,
    RateCardTitlePipe,
    TextPipe,
  ],
  templateUrl: './rate-card-row.html',
  styleUrl: './rate-card-row.scss',
})
export class RateCardRow {
  readonly rateCard = input.required<RateCard>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly zoneOption = computed(() =>
    rateCardOption(RATE_CARD_ZONE_OPTIONS, this.rateCard().zone),
  );
}
