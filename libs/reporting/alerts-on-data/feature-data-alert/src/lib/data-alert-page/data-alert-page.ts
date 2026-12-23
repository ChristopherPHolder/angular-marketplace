import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Metric, metricTitle } from '@marketplace/entities/metric/model';
import {
  MetricHighlight,
  MetricInspector,
  MetricTile,
  MetricTitlePipe,
} from '@marketplace/entities/metric/ui';
import { AlertsOnDataStore } from '@marketplace/reporting/alerts-on-data/data-access';
import { DataAlertPageFacts } from '../data-alert-page-facts/data-alert-page-facts';
import { DataAlertPageStory } from '../data-alert-page-story/data-alert-page-story';

/** The figure, its limit and when it last fired. */
@Component({
  selector: 'reporting-data-alert-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    DataAlertPageFacts,
    DataAlertPageStory,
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
  ],
  templateUrl: './data-alert-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class DataAlertPage {
  private readonly store = inject(AlertsOnDataStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('reporting.alerts-on-data.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly metric = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const metric = this.metric.hasValue() ? this.metric.value() : undefined;
      return {
        title: metric ? metricTitle(metric) : 'Data alert',
        description: metric?.explanation,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Metric>): Promise<void> {
    const metric = this.metric.value();
    if (!metric) return;
    await this.saving.run(async () =>
      this.metric.set(await this.store.change(metric.id, changes)),
    );
  }
}
