import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { NotificationCard } from '@marketplace/entities/notification/ui';
import { AlertsStore } from '@marketplace/insights/alerts/data-access';
import {
  LatestInsightAlertsOptions,
  readLatestInsightAlertsOptions,
} from '../latest-insight-alerts-options';

/** Numbers that went up or down more than usual. */
@Component({
  selector: 'insights-latest-insight-alerts-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NotificationCard,
    TextPipe,
  ],
  templateUrl: './latest-insight-alerts-widget.html',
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
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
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
