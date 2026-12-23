import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';

import { RateCard } from '@marketplace/entities/rate-card/model';

/** What people look for in a rate card. Every larger view has it in it. */
@Component({
  selector: 'entity-rate-card-highlight',
  imports: [MoneyPipe],
  templateUrl: './rate-card-highlight.html',
  styleUrl: './rate-card-highlight.scss',
})
export class RateCardHighlight {
  readonly rateCard = input.required<RateCard>();
}
