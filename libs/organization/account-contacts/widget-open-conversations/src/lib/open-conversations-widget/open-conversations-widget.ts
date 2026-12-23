import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ConversationRow } from '@marketplace/entities/conversation/ui';
import { AccountContactsStore } from '@marketplace/organization/account-contacts/data-access';
import {
  OpenConversationsOptions,
  readOpenConversationsOptions,
} from '../open-conversations-options';

/** What is being talked about with us. */
@Component({
  selector: 'organization-open-conversations-widget',
  imports: [
    Arrangement,
    ConversationRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './open-conversations-widget.html',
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
export class OpenConversationsWidget {
  private readonly widget = injectWidget<OpenConversationsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccountContactsStore);
  protected readonly options = readOpenConversationsOptions(
    this.widget.options,
  );
  protected readonly conversations = this.store.conversations(() => ({
    sort: '-lastMessageAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
