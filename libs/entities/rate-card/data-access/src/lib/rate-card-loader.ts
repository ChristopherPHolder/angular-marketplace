import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { RateCard } from '@marketplace/entities/rate-card/model';
import { RateCardRepository } from './rate-card-repository';

/** Loads rate cards for a page, and follows what is asked for. */
@Service()
export class RateCardLoader extends KindLoader<RateCard> {
  protected readonly repository = inject(RateCardRepository);
}
