import { Component, inject } from '@angular/core';
import { ForumsStore } from '@marketplace/community/forums/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ConversationCard,
  ConversationWays,
} from '@marketplace/entities/conversation/ui';

const ORDERS: readonly ListOrder[] = [
  { value: '-lastMessageAt', label: 'Newest first' },
  { value: 'lastMessageAt', label: 'Oldest first' },
  { value: '-unread', label: 'Unread: highest first' },
];

/** Ask, show and argue, in a friendly way. */
@Component({
  selector: 'community-forums-page',
  imports: [
    Arrangement,
    ConversationCard,
    ConversationWays,
    Each,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './forums-page.html',
})
export class ForumsPage {
  private readonly store = inject(ForumsStore);

  protected readonly address = injectListAddress({
    sort: '-lastMessageAt',
    always: { kind: 'forum' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Forums',
      description: 'Ask, show and argue, in a friendly way.',
    }));
  }
}
