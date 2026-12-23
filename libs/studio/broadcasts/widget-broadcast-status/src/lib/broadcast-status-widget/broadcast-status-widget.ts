import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { NotificationCard } from '@marketplace/entities/notification/ui';
import { BroadcastsStore } from '@marketplace/studio/broadcasts/data-access';
import {
  BroadcastStatusOptions,
  readBroadcastStatusOptions,
} from '../broadcast-status-options';

/** The last messages sent to everybody. */
@Component({
  selector: 'studio-broadcast-status-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NotificationCard,
    TextPipe,
  ],
  templateUrl: './broadcast-status-widget.html',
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
export class BroadcastStatusWidget {
  private readonly widget = injectWidget<BroadcastStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BroadcastsStore);
  protected readonly options = readBroadcastStatusOptions(this.widget.options);
  protected readonly notifications = this.store.list(() => ({
    sort: '-sentAt',
    pageSize: this.options.count,
  }));
}
