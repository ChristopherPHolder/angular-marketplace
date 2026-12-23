import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CollectionsPlanningStore } from '@marketplace/merchandising/collections-planning/data-access';
import {
  SoldOutShareOptions,
  readSoldOutShareOptions,
} from '../sold-out-share-options';

/** How many seasons are on sale. */
@Component({
  selector: 'merchandising-sold-out-share-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (seasons.hasValue()) {
      @if (!seasons.value().items.length) {
        <ds-empty-state [heading]="'No seasons yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="on sale"
          open="not on sale"
        />
      }
    } @else if (seasons.error()) {
      <core-error-message
        message="We couldn’t load the season tickets"
        (retry)="seasons.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((seasons.hasValue() && !seasons.value().items.length))`,
  },
})
export class SoldOutShareWidget {
  private readonly widget = injectWidget<SoldOutShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CollectionsPlanningStore);
  protected readonly options = readSoldOutShareOptions(this.widget.options);
  protected readonly seasons = this.store.seasons(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.seasons.hasValue() ? (this.seasons.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'on-sale')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
