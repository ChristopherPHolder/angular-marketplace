import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
} from '@marketplace/entities/conversation/model';
import { ConversationWays } from '@marketplace/entities/conversation/ui';
import { NegotiationsStore } from '@marketplace/quoting/negotiations/data-access';
import { NegotiationsPageTable } from '../negotiations-page-table/negotiations-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-lastMessageAt', label: 'Newest first' },
  { value: 'lastMessageAt', label: 'Oldest first' },
  { value: '-unread', label: 'Unread: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: CONVERSATION_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Kind', options: CONVERSATION_KIND_OPTIONS },
];

/** Offers under discussion. */
@Component({
  selector: 'quoting-negotiations-page',
  imports: [
    ConversationWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    NegotiationsPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './negotiations-page.html',
})
export class NegotiationsPage {
  private readonly store = inject(NegotiationsStore);

  protected readonly address = injectListAddress({
    sort: '-lastMessageAt',
    filters: ['status', 'kind'],
  });
  protected readonly conversations = this.store.conversations(
    this.address.request,
  );
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Negotiations',
      description: 'Offers under discussion.',
      isPrivate: true,
    }));
  }
}
