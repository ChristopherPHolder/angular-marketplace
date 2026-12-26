import { Component, computed, inject, linkedSignal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MovingList } from '@marketplace/core/motion/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SavedSearch,
  SavedSearchStatus,
} from '@marketplace/entities/saved-search/model';
import {
  NewestBySearch,
  SavedSearchesStore,
} from '@marketplace/search/saved-searches/data-access';
import { SavedSearchCard } from '../saved-search-card/saved-search-card';

/** Everything somebody looks for again and again, with what came in since. */
@Component({
  selector: 'search-saved-searches-page',
  imports: [
    Alert,
    Button,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketLink,
    MovingList,
    PageHeading,
    PageLayout,
    SavedSearchCard,
    Slot,
    TextPipe,
  ],
  templateUrl: './saved-searches-page.html',
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      min-inline-size: 0;
    }
  `,
})
export class SavedSearchesPage {
  private readonly store = inject(SavedSearchesStore);

  protected readonly searches = this.store.mine();
  protected readonly mine = computed(() =>
    this.searches.hasValue() ? this.searches.value().items : undefined,
  );
  private readonly found = this.store.newest(() => {
    const all = this.mine()?.map(({ query }) => query);
    return all?.length ? all : undefined;
  });
  /** Taking one away leaves the pictures of the others where they are. */
  protected readonly newest = linkedSignal<
    NewestBySearch | undefined,
    NewestBySearch
  >({
    source: () => (this.found.hasValue() ? this.found.value() : undefined),
    computation: (now, before) => now ?? before?.value ?? {},
  });
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({ title: 'Saved searches', isPrivate: true }));
  }

  protected look(search: SavedSearch): void {
    void this.work.run(() => this.store.look(search));
  }

  protected move(search: SavedSearch, status: SavedSearchStatus): void {
    void this.work.run(() => this.store.move(search, status));
  }

  protected remove({ id }: SavedSearch): void {
    void this.work.run(() => this.store.remove([id]));
  }
}
