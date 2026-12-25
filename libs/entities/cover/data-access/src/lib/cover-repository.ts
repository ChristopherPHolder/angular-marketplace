import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Cover,
  CoverDraft,
  COVER_KIND,
} from '@marketplace/entities/cover/model';

/** The covers of the current market, from our own backend. */
@Service()
export class CoverRepository extends KindRepository<Cover, CoverDraft> {
  readonly kind = COVER_KIND;
}
