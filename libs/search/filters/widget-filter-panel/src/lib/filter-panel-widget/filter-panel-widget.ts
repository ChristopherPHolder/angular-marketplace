import { Component, computed } from '@angular/core';
import { OptionCounts } from '@marketplace/core/catalog/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  FilterPanelOptions,
  readFilterPanelOptions,
} from '../filter-panel-options';
import { FilterPanelSidebar } from '../filter-panel-sidebar/filter-panel-sidebar';
import { FilterPanelTopBar } from '../filter-panel-top-bar/filter-panel-top-bar';

/**
 * Everything the market lets people choose by: the type, the price and what
 * its catalog asks.
 */
@Component({
  selector: 'search-filter-panel-widget',
  imports: [FilterPanelSidebar, FilterPanelTopBar],
  providers: [provideSharedSearch()],
  template: `@switch (design) {
    @case ('top-bar') {
      <search-filter-panel-top-bar
        [options]="options"
        [filters]="search.query().filters"
        [counts]="counts()"
        (applied)="search.filter($event)"
      />
    }
    @default {
      <search-filter-panel-sidebar
        [options]="options"
        [filters]="search.query().filters"
        [counts]="counts()"
        (applied)="search.filter($event)"
      />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class FilterPanelWidget {
  private readonly widget = injectWidget<FilterPanelOptions>();
  protected readonly search = injectSearch<unknown>();
  protected readonly design = this.widget.design ?? 'sidebar';
  protected readonly options = readFilterPanelOptions(this.widget.options);
  protected readonly counts = computed((): OptionCounts => {
    const facets = this.options.counts ? this.search.result()?.facets : [];
    return Object.fromEntries(
      (facets ?? []).map(({ name, options }) => [
        name,
        new Map(options.map(({ value, count }) => [value, count])),
      ]),
    );
  });
}
