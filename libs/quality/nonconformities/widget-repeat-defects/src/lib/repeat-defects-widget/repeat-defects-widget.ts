import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { INCIDENT_SEVERITY_OPTIONS } from '@marketplace/entities/incident/model';
import {
  IncidentLabel,
  IncidentTitlePipe,
} from '@marketplace/entities/incident/ui';
import { NonconformitiesStore } from '@marketplace/quality/nonconformities/data-access';
import {
  RepeatDefectsOptions,
  readRepeatDefectsOptions,
} from '../repeat-defects-options';

/** Defects still being worked on. */
@Component({
  selector: 'quality-repeat-defects-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    IncidentLabel,
    IncidentTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './repeat-defects-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((incidents.hasValue() && !incidents.value().items.length))`,
  },
})
export class RepeatDefectsWidget {
  private readonly widget = injectWidget<RepeatDefectsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NonconformitiesStore);
  protected readonly options = readRepeatDefectsOptions(this.widget.options);
  protected readonly incidents = this.store.list(() => ({
    sort: '-startedAt',
    filters: { status: 'working' },
    pageSize: this.options.count,
  }));
  protected readonly severityOptions = INCIDENT_SEVERITY_OPTIONS;
}
