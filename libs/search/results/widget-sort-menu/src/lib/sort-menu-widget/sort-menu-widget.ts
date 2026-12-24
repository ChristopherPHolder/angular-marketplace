import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Select } from '@marketplace/design-system/select';
import { Listing } from '@marketplace/entities/listing/model';
import { SortMenuOptions, readSortMenuOptions } from '../sort-menu-options';

/** One way to put results in order. */
export interface ResultOrder {
  readonly value: string;
  readonly label: string;
}

const OLDEST = 'publishedAt';

const ORDERS: readonly ResultOrder[] = [
  { value: '', label: 'Best match' },
  { value: '-publishedAt', label: 'Newest first' },
  { value: OLDEST, label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-price', label: 'Most expensive first' },
];

/** In which order the results come. */
@Component({
  selector: 'search-sort-menu-widget',
  imports: [Select, TextPipe],
  providers: [provideSharedSearch()],
  template: `<label>
    <span>{{ options.label | text }}</span>
    <select
      dsSelect
      [value]="search.query().sort"
      (valueChange)="search.sortBy($event)"
    >
      @for (order of orders; track order.value) {
        <option [value]="order.value">{{ order.label | text }}</option>
      }
    </select>
  </label>`,
  styles: `
    :host {
      display: block;
    }
    label {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class SortMenuWidget {
  private readonly widget = injectWidget<SortMenuOptions>();
  protected readonly search = injectSearch<Listing>();
  protected readonly options = readSortMenuOptions(this.widget.options);
  protected readonly orders = ORDERS.filter(
    ({ value }) => this.options.oldest || value !== OLDEST,
  );
}
