import { Component, computed } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { SaveSearch } from '@marketplace/core/search/ui';
import { shareWithPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Select } from '@marketplace/design-system/select';
import { Listing } from '@marketplace/entities/listing/model';
import {
  RESULT_LOOK,
  ResultLook,
} from '@marketplace/search/results/data-access';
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

const LOOKS: readonly { readonly look: ResultLook; readonly label: string }[] =
  [
    { look: 'grid', label: 'Grid' },
    { look: 'list', label: 'List' },
  ];

/** In which order the results come, and a way to keep the search. */
@Component({
  selector: 'search-sort-menu-widget',
  imports: [Button, Icon, NumberPipe, SaveSearch, Select, TextPipe],
  providers: [provideSharedSearch()],
  template: `<div class="row">
      <label>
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
      </label>
      <core-save-search smallWhenNarrow [search]="search.asked()" />
      @if (options.looks) {
        <div class="looks" role="group" [attr.aria-label]="'Show as' | text">
          @for (one of looks; track one.look) {
            <button
              type="button"
              dsButton
              iconOnly
              [variant]="look() === one.look ? 'primary' : 'secondary'"
              [attr.aria-pressed]="look() === one.look"
              [attr.aria-label]="one.label | text"
              [title]="one.label | text"
              (click)="choose(one.look)"
            >
              <ds-icon [name]="one.look" />
            </button>
          }
        </div>
      }
    </div>
    @if (search.result(); as result) {
      @switch (options.count) {
        @case ('heading') {
          <h1>
            <span role="status">{{
              '{count} results' | text: { count: (result.total | number) }
            }}</span>
          </h1>
        }
        @case ('text') {
          <p role="status">
            {{ '{count} results' | text: { count: (result.total | number) } }}
          </p>
        }
      }
    } @else if (options.count === 'heading' && !search.error()) {
      <!-- Keeps the place, so that nothing below moves once the number is there. -->
      <p class="heading" aria-hidden="true">&nbsp;</p>
    }`,
  styles: `
    :host {
      display: block;
    }
    label {
      display: flex;
      flex: 0 1 20rem;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-inline-size: 0;
    }
    .row,
    .looks {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .looks {
      flex-wrap: nowrap;
    }
    h1,
    p {
      margin: calc(var(--space) * 4) 0 0;
    }
    h1,
    .heading {
      font: 700 1.5rem / 1.3 var(--font-heading);
    }
    label span {
      flex: none;
      color: var(--color-text-muted);
    }
    @container (width < 30rem) {
      .row {
        flex-wrap: nowrap;
        gap: calc(var(--space) * 2);
      }
    }
    /* The order says what it is by itself. The label stays for who listens. */
    @container (width < 17rem) {
      label span {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    }
  `,
})
export class SortMenuWidget {
  private readonly widget = injectWidget<SortMenuOptions>();
  protected readonly search = injectSearch<Listing>();
  protected readonly options = readSortMenuOptions(this.widget.options);
  private readonly chosen = shareWithPage(RESULT_LOOK);
  protected readonly looks = LOOKS;
  protected readonly look = computed(() => this.chosen() ?? 'grid');
  protected readonly orders = ORDERS.filter(
    ({ value }) => this.options.oldest || value !== OLDEST,
  );

  protected choose(look: ResultLook): void {
    this.chosen.set(look);
  }
}
