import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  MetricHighlight,
  MetricInspector,
  MetricTile,
  MetricTitlePipe,
} from '@marketplace/entities/metric/ui';
import { UsageStore } from '@marketplace/recurring/usage/data-access';
import { UsageMeterPageFacts } from '../usage-meter-page-facts/usage-meter-page-facts';
import { UsageMeterPageStory } from '../usage-meter-page-story/usage-meter-page-story';

/** One meter's readings over time. */
@Component({
  selector: 'recurring-usage-meter-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    MetricHighlight,
    MetricInspector,
    MetricTile,
    MetricTitlePipe,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    UsageMeterPageFacts,
    UsageMeterPageStory,
  ],
  templateUrl: './usage-meter-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class UsageMeterPage {
  private readonly store = inject(UsageStore);

  protected readonly id = injectRouteId();
  protected readonly metric = this.store.metric(this.id);
  private readonly around = this.store.metrics(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const metric = this.metric.hasValue() ? this.metric.value() : undefined;
      return {
        title: metric ? metricTitle(metric) : 'Usage meter',
        description: metric?.explanation,
        isPrivate: true,
      };
    });
  }
}
