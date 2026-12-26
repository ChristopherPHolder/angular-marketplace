import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Season,
  SeasonDraft,
  SEASON_KIND,
} from '@marketplace/entities/season/model';

/** The season tickets of the current market, from our own backend. */
@Service()
export class SeasonRepository extends KindRepository<Season, SeasonDraft> {
  readonly kind = SEASON_KIND;
}
