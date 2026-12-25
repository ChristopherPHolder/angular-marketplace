import { Component, computed, inject } from '@angular/core';
import { numberIn } from '@marketplace/core/catalog/util';
import { Goal } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ProgressStore } from '@marketplace/product/progress/data-access';
import {
  GoalProgressOptions,
  readGoalProgressOptions,
} from '../goal-progress-options';

/** How many have joined in, of those it takes. */
@Component({
  selector: 'product-goal-progress-widget',
  imports: [Goal, TextPipe, WidgetFrame],
  templateUrl: './goal-progress-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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
