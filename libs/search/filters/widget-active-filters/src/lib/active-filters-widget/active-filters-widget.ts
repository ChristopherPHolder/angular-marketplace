import { Component, computed, inject } from '@angular/core';
import { isFilterSet } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  ActiveFilter,
  ActiveFilterValue,
} from '../active-filter-value/active-filter-value';
import {
  ActiveFiltersOptions,
  readActiveFiltersOptions,
} from '../active-filters-options';

const NAMES: Readonly<Record<string, string>> = {
  type: 'What',
  price: 'Price',
  currency: 'Currency',
  saleMode: 'How to buy',
  categoryId: 'Category',
  sellerId: 'Seller',
};

/**
 * What the results are narrowed down by, to take away again. Not there without
 * any.
 */
@Component({
  selector: 'search-active-filters-widget',
  imports: [ActiveFilterValue, Button, Chip, ChipGroup, EmptyState, TextPipe],
  providers: [provideSharedSearch()],
  template: `@if (search) {
    @if (!active().length) {
      <ds-empty-state
        [heading]="'You see everything there is' | text"
        [level]="3"
      />
    } @else {
      <ds-chip-group [label]="'You narrowed it down to' | text">
        @for (filter of active(); track filter.name) {
          <ds-chip
            [removeLabel]="
              'Remove {filter}' | text: { filter: (filter.label | text) }
            "
            (removed)="remove(filter.name)"
            ><small>{{ filter.label | text }}</small>
            <search-active-filter-value [filter]="filter"
          /></ds-chip>
        }
        @if (active().length > 1) {
          <button
            type="button"
            dsButton
            variant="ghost"
            size="small"
            (click)="search.clearFilters()"
          >
            {{ 'Clear all' | text }}
          </button>
        }
      </ds-chip-group>
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((search && !active().length))`,
  },
})
export class ActiveFiltersWidget {
  private readonly widget = injectWidget<ActiveFiltersOptions>();
  private readonly market = inject(MarketStore);
  protected readonly options = readActiveFiltersOptions(this.widget.options);
  protected readonly search = injectSearch<unknown>();
  protected readonly active = computed((): readonly ActiveFilter[] => {
    const { catalog } = this.market.configuration();
    const attributes = Object.values(catalog).flatMap(
      (type) => type.attributes,
    );
    return Object.entries(this.search.query().filters)
      .filter(([, value]) => isFilterSet(value))
      .map(([name, value]) => {
        const attribute = attributes.find((one) => one.name === name);
        return {
          name,
          value,
          attribute,
          label: attribute?.label ?? NAMES[name] ?? name,
        };
      });
  });

  protected remove(name: string): void {
    const { filters } = this.search.query();
    void this.search.filter(
      Object.fromEntries(
        Object.entries(filters).filter(([one]) => one !== name),
      ),
    );
  }
}
