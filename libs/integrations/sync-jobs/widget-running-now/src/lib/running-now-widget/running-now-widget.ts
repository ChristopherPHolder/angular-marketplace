import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SyncRunRow } from '@marketplace/entities/sync-run/ui';
import { SyncJobsStore } from '@marketplace/integrations/sync-jobs/data-access';
import {
  RunningNowOptions,
  readRunningNowOptions,
} from '../running-now-options';

/** Jobs at work at this moment. */
@Component({
  selector: 'integrations-running-now-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SyncRunRow,
    TextPipe,
  ],
  templateUrl: './running-now-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((syncRuns.hasValue() && !syncRuns.value().items.length))`,
  },
})
export class RunningNowWidget {
  private readonly widget = injectWidget<RunningNowOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SyncJobsStore);
  protected readonly options = readRunningNowOptions(this.widget.options);
  protected readonly syncRuns = this.store.list(() => ({
    sort: '-startedAt',
    filters: { status: 'running' },
    pageSize: this.options.count,
  }));
}
