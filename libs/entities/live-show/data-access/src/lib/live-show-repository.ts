import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  LiveShow,
  LiveShowDraft,
  LIVE_SHOW_KIND,
} from '@marketplace/entities/live-show/model';

/** The live shows of the current market, from our own backend. */
@Service()
export class LiveShowRepository extends KindRepository<
  LiveShow,
  LiveShowDraft
> {
  readonly kind = LIVE_SHOW_KIND;
}
