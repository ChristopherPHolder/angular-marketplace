import { Component, computed, inject } from '@angular/core';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PictureCard } from '@marketplace/entities/listing/ui';
import { isNewIn } from '@marketplace/entities/saved-search/model';
import { SavedSearchesStore } from '@marketplace/search/saved-searches/data-access';
import {
  NewMatchesOptions,
  readNewMatchesOptions,
} from '../new-matches-options';

/** What came in for the searches somebody saved, since they last looked at them. */
@Component({
  selector: 'search-new-matches-widget',
  imports: [PictureCard],
  template: `<entity-picture-card
    link="search/saved-searches"
    linkLabel="All saved searches"
    [heading]="options.title"
    [pictures]="pictures()"
  />`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class NewMatchesWidget {
  private readonly widget = injectWidget<NewMatchesOptions>();
  protected readonly options = readNewMatchesOptions(this.widget.options);
  private readonly store = inject(SavedSearchesStore);

  private readonly searches = this.store.mine();
  private readonly mine = computed(() =>
    this.searches.hasValue() ? this.searches.value().items : [],
  );
  private readonly found = this.store.newest(() => {
    const queries = this.mine().map(({ query }) => query);
    return queries.length ? queries : undefined;
  });
  /** Two searches can find the same thing. */
  protected readonly pictures = computed(() => {
    const found = this.found.hasValue() ? this.found.value() : undefined;
    const fresh = this.mine().flatMap((search) =>
      (found?.[search.query]?.shown ?? [])
        .filter(({ publishedAt }) => isNewIn(search, publishedAt))
        .map(({ id, title, picture }) => ({
          id,
          label: title,
          path: `listing/details/${id}`,
          picture,
        })),
    );
    return [...new Map(fresh.map((one) => [one.id, one])).values()];
  });
}
