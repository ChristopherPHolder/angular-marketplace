import { Component, computed, inject } from '@angular/core';
import { numberIn } from '@marketplace/core/catalog/util';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProgressStore } from '@marketplace/product/progress/data-access';
import {
  GoalProgressOptions,
  readGoalProgressOptions,
} from '../goal-progress-options';

/** How many have joined in, of those it takes. */
@Component({
  selector: 'product-goal-progress-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  templateUrl: './goal-progress-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && value() === undefined))`,
  },
})
export class GoalProgressWidget {
  private readonly widget = injectWidget<GoalProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProgressStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readGoalProgressOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly value = computed(() =>
    this.listing.hasValue()
      ? numberIn(this.listing.value()?.attributes[this.options.attribute])
      : undefined,
  );
}
