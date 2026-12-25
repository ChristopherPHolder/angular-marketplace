import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';

import { RateCard } from '@marketplace/entities/rate-card/model';

/** What people look for in a rate card. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-rate-card-highlight',
  imports: [MoneyPipe],
  templateUrl: './rate-card-highlight.html',
})
export class RateCardHighlight {
  readonly rateCard = input.required<RateCard>();
}
