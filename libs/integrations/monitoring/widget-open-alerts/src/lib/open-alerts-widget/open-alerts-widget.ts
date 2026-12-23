import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { IncidentRow } from '@marketplace/entities/incident/ui';
import { MonitoringStore } from '@marketplace/integrations/monitoring/data-access';
import {
  OpenAlertsOptions,
  readOpenAlertsOptions,
} from '../open-alerts-options';

/** Alerts nobody has closed. */
@Component({
  selector: 'integrations-open-alerts-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    IncidentRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './open-alerts-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((incidents.hasValue() && !incidents.value().items.length))`,
  },
})
export class OpenAlertsWidget {
  private readonly widget = injectWidget<OpenAlertsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MonitoringStore);
  protected readonly options = readOpenAlertsOptions(this.widget.options);
  protected readonly incidents = this.store.list(() => ({
    sort: '-startedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
