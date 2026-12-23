import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BrandStoresStore } from '@marketplace/merchandising/brand-stores/data-access';
import {
  FollowersGainedOptions,
  readFollowersGainedOptions,
} from '../followers-gained-options';

/** How many pages are open to followers. */
@Component({
  selector: 'merchandising-followers-gained-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (collections.hasValue()) {
      @if (!collections.value().items.length) {
        <ds-empty-state [heading]="'No brand pages yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="published"
          open="still closed"
        />
      }
    } @else if (collections.error()) {
      <core-error-message
        message="We couldn’t load the collections"
        (retry)="collections.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((collections.hasValue() && !collections.value().items.length))`,
  },
})
export class FollowersGainedWidget {
  private readonly widget = injectWidget<FollowersGainedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BrandStoresStore);
  protected readonly options = readFollowersGainedOptions(this.widget.options);
  protected readonly collections = this.store.collections(() => ({
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.collections.hasValue() ? (this.collections.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'published')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
