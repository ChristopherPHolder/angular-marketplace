import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  RATE_CARD_STATUSES,
  RateCard,
  rateCardOption,
} from '@marketplace/entities/rate-card/model';

/** Where it stands, in a word and a color: draft, in use, retired. */
@Component({
  selector: 'entity-rate-card-label',
  imports: [Badge, TextPipe],
  templateUrl: './rate-card-label.html',
  styleUrl: './rate-card-label.scss',
})
export class RateCardLabel {
  readonly rateCard = input.required<RateCard>();

  protected readonly status = computed(() =>
    rateCardOption(RATE_CARD_STATUSES, this.rateCard().status),
  );
}
