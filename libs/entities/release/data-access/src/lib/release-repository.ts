import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Release,
  ReleaseDraft,
  RELEASE_KIND,
} from '@marketplace/entities/release/model';

/** The releases of the current market, from our own backend. */
@Service()
export class ReleaseRepository extends KindRepository<Release, ReleaseDraft> {
  readonly kind = RELEASE_KIND;
}
