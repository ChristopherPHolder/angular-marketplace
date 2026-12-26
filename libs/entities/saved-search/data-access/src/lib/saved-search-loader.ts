import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { SavedSearch } from '@marketplace/entities/saved-search/model';
import { SavedSearchRepository } from './saved-search-repository';

/** Loads saved searches for a page, and follows what is asked for. */
@Service()
export class SavedSearchLoader extends KindLoader<SavedSearch> {
  protected readonly repository = inject(SavedSearchRepository);
}
