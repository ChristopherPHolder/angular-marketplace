import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ConversationRow } from '@marketplace/entities/conversation/ui';
import { NegotiationsStore } from '@marketplace/quoting/negotiations/data-access';
import {
  AwaitingOurReplyOptions,
  readAwaitingOurReplyOptions,
} from '../awaiting-our-reply-options';

/** Customers who wrote and have no answer. */
@Component({
  selector: 'quoting-awaiting-our-reply-widget',
  imports: [
    Arrangement,
    ConversationRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './awaiting-our-reply-widget.html',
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
export class AwaitingOurReplyWidget {
  private readonly widget = injectWidget<AwaitingOurReplyOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NegotiationsStore);
  protected readonly options = readAwaitingOurReplyOptions(this.widget.options);
  protected readonly conversations = this.store.conversations(() => ({
    sort: 'lastMessageAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
