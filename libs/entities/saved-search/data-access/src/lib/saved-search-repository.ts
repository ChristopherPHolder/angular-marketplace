import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  SavedSearch,
  SavedSearchDraft,
  SAVED_SEARCH_KIND,
} from '@marketplace/entities/saved-search/model';

/** The saved searches of the current market, from our own backend. */
@Service()
export class SavedSearchRepository extends KindRepository<
  SavedSearch,
  SavedSearchDraft
> {
  readonly kind = SAVED_SEARCH_KIND;
}
