import { Pipe, PipeTransform } from '@angular/core';
import { RateCard, rateCardTitle } from '@marketplace/entities/rate-card/model';

/** What it is called: `{{ rateCard | rateCardTitle }}`. Nothing while there is none. */
@Pipe({ name: 'rateCardTitle' })
export class RateCardTitlePipe implements PipeTransform {
  transform(rateCard: RateCard | null | undefined): string {
    return rateCard ? rateCardTitle(rateCard) : '';
  }
}
