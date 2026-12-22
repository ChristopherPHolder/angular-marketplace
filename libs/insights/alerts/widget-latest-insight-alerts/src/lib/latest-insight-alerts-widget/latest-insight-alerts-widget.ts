import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { NotificationCard } from '@marketplace/entities/notification/ui';
import { AlertsStore } from '@marketplace/insights/alerts/data-access';
import {
  LatestInsightAlertsOptions,
  readLatestInsightAlertsOptions,
} from '../latest-insight-alerts-options';
import { LatestInsightAlertsSkeleton } from '../latest-insight-alerts-skeleton/latest-insight-alerts-skeleton';

/** Numbers that went up or down more than usual. */
@Component({
  selector: 'insights-latest-insight-alerts-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LatestInsightAlertsSkeleton,
    Link,
    MarketLink,
    NotificationCard,
    TextPipe,
  ],
  templateUrl: './latest-insight-alerts-widget.html',
  styleUrl: './latest-insight-alerts-widget.scss',
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((notifications.hasValue() && !notifications.value().items.length))`,
  },
})
export class LatestInsightAlertsWidget {
  private readonly widget = injectWidget<LatestInsightAlertsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AlertsStore);
  protected readonly options = readLatestInsightAlertsOptions(
    this.widget.options,
  );
  protected readonly notifications = this.store.list(() => ({
    sort: '-sentAt',
    pageSize: this.options.count,
  }));
}
