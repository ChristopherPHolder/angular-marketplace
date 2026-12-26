import { ResourceRef, Service, inject } from '@angular/core';
import { SharedLoads, reloadOn } from '@marketplace/core/api/util';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Texts } from '@marketplace/core/localization/util';
import {
  SearchResult,
  readSearch,
  toSearchParams,
} from '@marketplace/core/search/util';
import { Session } from '@marketplace/core/session/util';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
import type { Listing } from '@marketplace/entities/listing/model';
import {
  SavedSearchLoader,
  SavedSearchRepository,
} from '@marketplace/entities/saved-search/data-access';
import {
  SavedSearch,
  SavedSearchDraft,
} from '@marketplace/entities/saved-search/model';
import {
  Newest,
  categoriesIn,
  nameOfSearch,
  newestOf,
} from '@marketplace/search/saved-searches/util';

/** Nobody goes through more. */
const MOST = 50;

/** What each search finds, by how it is written. */
export type NewestBySearch = Readonly<Record<string, Newest>>;

/** Searches that go on by themselves. */
@Service()
export class SavedSearchesStore extends KindStore<
  SavedSearch,
  SavedSearchDraft
> {
  protected readonly domain = 'search/saved-searches';
  protected readonly loader = inject(SavedSearchLoader);
  protected readonly repository = inject(SavedSearchRepository);
  protected override readonly moves = ['watching', 'quiet'] as const;
  private readonly shared = inject(SharedLoads);
  private readonly session = inject(Session);
  private readonly categories = inject(CategoryRepository);
  private readonly texts = inject(Texts);

  /** All of whoever is signed in, the last saved first. */
  mine(): ResourceRef<{ readonly items: readonly SavedSearch[] } | undefined> {
    return this.list(() =>
      this.session.user() ? { sort: '-savedAt', pageSize: MOST } : undefined,
    );
  }

  /**
   * What these searches find, the newest first. One that fails is left out, and
   * the others still show.
   */
  newest(
    queries: () => readonly string[] | undefined,
  ): ResourceRef<NewestBySearch | undefined> {
    const found = this.shared.follow(() => {
      const all = queries();
      return (
        all && {
          id: `newest:${this.inMarket()}:${all.join()}`,
          loader: async () =>
            Object.fromEntries(
              (await Promise.all(all.map((one) => this.find(one)))).flat(),
            ),
        }
      );
    });
    return reloadOn(found, this.notifier.about('search.new-match'));
  }

  /**
   * Saves it, or lets it go.
   *
   * @param onlySaves what is saved already stays
   * @returns whether it is saved now
   */
  async toggle(query: string, onlySaves = false): Promise<boolean> {
    // Whoever just signed in may have saved it long ago.
    const { items } = await this.repository.list({ pageSize: MOST });
    const saved = items.filter((one) => one.query === query);
    if (saved.length && onlySaves) return true;
    if (saved.length) {
      await this.remove(saved.map(({ id }) => id));
      return false;
    }
    await this.add({
      userId: this.session.user()?.id ?? '',
      name: await this.nameOf(query),
      query,
    });
    return true;
  }

  /** They look at it now, so what it found until now isn’t new any more. */
  look({ id }: SavedSearch): Promise<SavedSearch> {
    return this.change(id, { seenAt: new Date().toISOString() });
  }

  private async find(query: string): Promise<readonly [string, Newest][]> {
    try {
      const result = await this.api.get<SearchResult<Listing>>(
        `${this.inMarket()}/search`,
        toSearchParams({ ...readSearch(query), sort: '-publishedAt' }),
      );
      return [[query, newestOf(result)]];
    } catch {
      return [];
    }
  }

  private async nameOf(query: string): Promise<string> {
    const ids = categoriesIn(query);
    const categories = ids.length ? await this.categories.find(ids) : [];
    const { catalog } = this.marketStore.configuration();
    const types = Object.entries(catalog).map(([type, { label }]) => [
      type,
      this.texts.text(label),
    ]);
    return (
      nameOfSearch(query, {
        categories: categories.map(({ name }) => name),
        types: Object.fromEntries(types),
      }) ?? this.texts.text('Everything')
    );
  }
}
