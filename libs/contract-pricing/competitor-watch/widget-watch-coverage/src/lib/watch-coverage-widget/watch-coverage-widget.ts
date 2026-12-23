import { Component, computed, inject } from '@angular/core';
import { CompetitorWatchStore } from '@marketplace/contract-pricing/competitor-watch/data-access';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  WatchCoverageOptions,
  readWatchCoverageOptions,
} from '../watch-coverage-options';

/** The share of watched offers that are still on sale. */
@Component({
  selector: 'contract-pricing-watch-coverage-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (listings.hasValue()) {
      @if (!listings.value().items.length) {
        <ds-empty-state [heading]="'Nothing is watched' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="live"
          open="gone"
        />
      }
    } @else if (listings.error()) {
      <core-error-message
        message="We couldn’t load the listings"
        (retry)="listings.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class WatchCoverageWidget {
  private readonly widget = injectWidget<WatchCoverageOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CompetitorWatchStore);
  protected readonly options = readWatchCoverageOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.listings.hasValue() ? (this.listings.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'live')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
