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
import { SchedulesStore } from '@marketplace/reporting/schedules/data-access';
import {
  FailedDeliveriesOptions,
  readFailedDeliveriesOptions,
} from '../failed-deliveries-options';

/** Deliveries nobody has opened. */
@Component({
  selector: 'reporting-failed-deliveries-widget',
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
  templateUrl: './failed-deliveries-widget.html',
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
export class FailedDeliveriesWidget {
  private readonly widget = injectWidget<FailedDeliveriesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SchedulesStore);
  protected readonly options = readFailedDeliveriesOptions(this.widget.options);
  protected readonly notifications = this.store.notifications(() => ({
    sort: '-sentAt',
    filters: { status: 'unread' },
    pageSize: this.options.count,
  }));
  protected readonly toneOptions = NOTIFICATION_TONE_OPTIONS;
}
