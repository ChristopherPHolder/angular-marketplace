import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { NotificationCard } from '@marketplace/entities/notification/ui';
import { AlertsOnDataStore } from '@marketplace/reporting/alerts-on-data/data-access';
import {
  FiredTodayOptions,
  readFiredTodayOptions,
} from '../fired-today-options';

/** Alerts that went off. */
@Component({
  selector: 'reporting-fired-today-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NotificationCard,
    TextPipe,
  ],
  templateUrl: './fired-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((notifications.hasValue() && !notifications.value().items.length))`,
  },
})
export class FiredTodayWidget {
  private readonly widget = injectWidget<FiredTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AlertsOnDataStore);
  protected readonly options = readFiredTodayOptions(this.widget.options);
  protected readonly notifications = this.store.notifications(() => ({
    sort: '-sentAt',
    filters: { status: 'unread' },
    pageSize: this.options.count,
  }));
}
