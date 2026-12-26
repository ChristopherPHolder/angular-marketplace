import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { SavedSearchRepository } from '@marketplace/entities/saved-search/data-access';
import {
  SavedSearch,
  SavedSearchDraft,
  SAVED_SEARCH_KIND,
} from '@marketplace/entities/saved-search/model';
import { savedSearchMother } from './saved-search.mother';

/** Keeps saved searches in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class SavedSearchRepositoryFake extends KindRepositoryFake<
  SavedSearch,
  SavedSearchDraft
> {
  readonly kind = SAVED_SEARCH_KIND;
  protected readonly mother = savedSearchMother;
}

export function provideSavedSearchRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SavedSearchRepositoryFake,
    {
      provide: SavedSearchRepository,
      useExisting: SavedSearchRepositoryFake,
    },
  ]);
}
