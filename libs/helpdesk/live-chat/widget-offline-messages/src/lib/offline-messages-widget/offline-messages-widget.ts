import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { LiveChatStore } from '@marketplace/helpdesk/live-chat/data-access';
import {
  OfflineMessagesOptions,
  readOfflineMessagesOptions,
} from '../offline-messages-options';

/** Visitors who wrote while nobody was there. */
@Component({
  selector: 'helpdesk-offline-messages-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, TextPipe, UserRow],
  templateUrl: './offline-messages-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class OfflineMessagesWidget {
  private readonly widget = injectWidget<OfflineMessagesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LiveChatStore);
  protected readonly options = readOfflineMessagesOptions(this.widget.options);
  protected readonly users = this.store.users(() => ({
    sort: 'name',
    pageSize: this.options.count,
  }));
}
