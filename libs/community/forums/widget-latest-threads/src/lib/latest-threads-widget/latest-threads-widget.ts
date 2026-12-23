import { Component, inject } from '@angular/core';
import { ForumsStore } from '@marketplace/community/forums/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ConversationCard } from '@marketplace/entities/conversation/ui';
import {
  LatestThreadsOptions,
  readLatestThreadsOptions,
} from '../latest-threads-options';

/** What people are talking about right now. */
@Component({
  selector: 'community-latest-threads-widget',
  imports: [
    Arrangement,
    ConversationCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './latest-threads-widget.html',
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
export class LatestThreadsWidget {
  private readonly widget = injectWidget<LatestThreadsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ForumsStore);
  protected readonly options = readLatestThreadsOptions(this.widget.options);
  protected readonly conversations = this.store.list(() => ({
    sort: '-lastMessageAt',
    pageSize: this.options.count,
  }));
}
