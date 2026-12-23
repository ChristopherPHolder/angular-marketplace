import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { NOTIFICATION_TONE_OPTIONS } from '@marketplace/entities/notification/model';
import {
  NotificationLabel,
  NotificationTitlePipe,
} from '@marketplace/entities/notification/ui';
import { AlertsOnDataStore } from '@marketplace/reporting/alerts-on-data/data-access';
import { MutedOptions, readMutedOptions } from '../muted-options';

/** Alerts somebody put away. */
@Component({
  selector: 'reporting-muted-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NotificationLabel,
    NotificationTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './muted-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((notifications.hasValue() && !notifications.value().items.length))`,
  },
})
export class MutedWidget {
  private readonly widget = injectWidget<MutedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AlertsOnDataStore);
  protected readonly options = readMutedOptions(this.widget.options);
  protected readonly notifications = this.store.notifications(() => ({
    filters: { status: 'archived' },
    pageSize: this.options.count,
  }));
  protected readonly toneOptions = NOTIFICATION_TONE_OPTIONS;
}
