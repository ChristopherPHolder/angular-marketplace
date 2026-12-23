import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReviewIntegrityStore } from '@marketplace/trust-safety/review-integrity/data-access';
import {
  IncentivisedShareOptions,
  readIncentivisedShareOptions,
} from '../incentivised-share-options';

/** How many reviews are published and can stand. */
@Component({
  selector: 'trust-safety-incentivised-share-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (reviews.hasValue()) {
      @if (!reviews.value().items.length) {
        <ds-empty-state [heading]="'No reviews yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="published"
          open="held or waiting"
        />
      }
    } @else if (reviews.error()) {
      <core-error-message
        message="We couldn’t load the reviews"
        (retry)="reviews.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reviews.hasValue() && !reviews.value().items.length))`,
  },
})
export class IncentivisedShareWidget {
  private readonly widget = injectWidget<IncentivisedShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReviewIntegrityStore);
  protected readonly options = readIncentivisedShareOptions(
    this.widget.options,
  );
  protected readonly reviews = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.reviews.hasValue() ? (this.reviews.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'published')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
