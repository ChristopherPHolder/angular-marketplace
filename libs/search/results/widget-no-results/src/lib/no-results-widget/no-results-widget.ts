import { Component, computed, inject } from '@angular/core';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Listing } from '@marketplace/entities/listing/model';
import { ResultsStore } from '@marketplace/search/results/data-access';
import { NoResultsOptions, readNoResultsOptions } from '../no-results-options';
import { NoResultsView } from '../no-results-view/no-results-view';

/** Shows up when a search finds nothing, with something to do about it. */
@Component({
  selector: 'search-no-results-widget',
  imports: [NoResultsView],
  providers: [provideSharedSearch()],
  template: `@if (isNothing()) {
    <search-no-results-view
      [options]="options"
      [query]="search.query()"
      [asked]="search.asked()"
      [listings]="newest()"
      (cleared)="clear($event)"
      (restarted)="restart()"
    />
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    :host([hidden]) {
      display: none;
    }
  `,
  host: { '[hidden]': '!isNothing()' },
})
export class NoResultsWidget {
  private readonly widget = injectWidget<NoResultsOptions>();
  private readonly store = inject(ResultsStore);
  protected readonly options = readNoResultsOptions(this.widget.options);
  protected readonly search = injectSearch<Listing>();
  protected readonly isNothing = computed(
    () => this.search.result()?.total === 0 && !this.search.error(),
  );
  private readonly others = this.store.list(() =>
    this.isNothing()
      ? { sort: '-publishedAt', filters: { status: 'live' }, pageSize: 4 }
      : undefined,
  );
  protected readonly newest = computed(() =>
    this.others.hasValue() ? (this.others.value()?.items ?? []) : [],
  );

  /** One filter less, everything else stays. */
  protected clear(name: string): void {
    const { filters } = this.search.query();
    void this.search.filter(
      Object.fromEntries(
        Object.entries(filters).filter(([one]) => one !== name),
      ),
    );
  }

  protected async restart(): Promise<void> {
    await this.search.search('');
    await this.search.clearFilters();
  }
}
