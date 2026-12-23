import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { NotificationCard } from '@marketplace/entities/notification/ui';
import { NotificationsLogicStore } from '@marketplace/rules-engine/notifications-logic/data-access';
import {
  MutedByRuleOptions,
  readMutedByRuleOptions,
} from '../muted-by-rule-options';

/** Messages that a rule put aside. */
@Component({
  selector: 'rules-engine-muted-by-rule-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NotificationCard,
    TextPipe,
  ],
  templateUrl: './muted-by-rule-widget.html',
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
export class MutedByRuleWidget {
  private readonly widget = injectWidget<MutedByRuleOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NotificationsLogicStore);
  protected readonly options = readMutedByRuleOptions(this.widget.options);
  protected readonly notifications = this.store.notifications(() => ({
    sort: '-sentAt',
    filters: { status: 'archived' },
    pageSize: this.options.count,
  }));
}
