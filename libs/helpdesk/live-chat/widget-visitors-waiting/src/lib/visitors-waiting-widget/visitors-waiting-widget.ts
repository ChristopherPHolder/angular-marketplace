import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ConversationRow } from '@marketplace/entities/conversation/ui';
import { LiveChatStore } from '@marketplace/helpdesk/live-chat/data-access';
import {
  VisitorsWaitingOptions,
  readVisitorsWaitingOptions,
} from '../visitors-waiting-options';

/** Chats that nobody answered yet. */
@Component({
  selector: 'helpdesk-visitors-waiting-widget',
  imports: [
    Arrangement,
    ConversationRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './visitors-waiting-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((conversations.hasValue() && !conversations.value().items.length))`,
  },
})
export class VisitorsWaitingWidget {
  private readonly widget = injectWidget<VisitorsWaitingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LiveChatStore);
  protected readonly options = readVisitorsWaitingOptions(this.widget.options);
  protected readonly conversations = this.store.list(() => ({
    sort: '-lastMessageAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
