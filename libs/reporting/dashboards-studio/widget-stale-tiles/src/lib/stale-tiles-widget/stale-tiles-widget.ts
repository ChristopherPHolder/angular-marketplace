import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReportRow } from '@marketplace/entities/report/ui';
import { DashboardsStudioStore } from '@marketplace/reporting/dashboards-studio/data-access';
import {
  StaleTilesOptions,
  readStaleTilesOptions,
} from '../stale-tiles-options';

/** Tiles whose numbers are old. */
@Component({
  selector: 'reporting-stale-tiles-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ReportRow,
    TextPipe,
  ],
  templateUrl: './stale-tiles-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reports.hasValue() && !reports.value().items.length))`,
  },
})
export class StaleTilesWidget {
  private readonly widget = injectWidget<StaleTilesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DashboardsStudioStore);
  protected readonly options = readStaleTilesOptions(this.widget.options);
  protected readonly reports = this.store.list(() => ({
    sort: 'lastRunAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
