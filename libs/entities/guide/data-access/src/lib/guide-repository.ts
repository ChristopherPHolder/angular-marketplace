import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Guide,
  GuideDraft,
  GUIDE_KIND,
} from '@marketplace/entities/guide/model';

/** The guides of the current market, from our own backend. */
@Service()
export class GuideRepository extends KindRepository<Guide, GuideDraft> {
  readonly kind = GUIDE_KIND;
}
