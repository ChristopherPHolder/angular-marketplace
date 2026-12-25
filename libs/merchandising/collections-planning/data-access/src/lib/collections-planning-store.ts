import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Collection,
  CollectionDraft,
} from '@marketplace/entities/collection/model';
import {
  CollectionLoader,
  CollectionRepository,
} from '@marketplace/entities/collection/data-access';
import { SeasonLoader } from '@marketplace/entities/season/data-access';

/** What goes live together, and when. */
@Service()
export class CollectionsPlanningStore extends KindStore<
  Collection,
  CollectionDraft
> {
  protected readonly domain = 'merchandising/collections-planning';
  protected readonly loader = inject(CollectionLoader);
  protected readonly repository = inject(CollectionRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly seasons = moreOf(SeasonLoader);
  readonly season = oneOf(SeasonLoader);
}
