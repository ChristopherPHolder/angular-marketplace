import { Component, computed, inject, input, signal } from '@angular/core';
import { MessagesStore } from '@marketplace/communication/messages/data-access';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindWays } from '@marketplace/core/kinds/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { sharedSteps } from '@marketplace/core/processes/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { WidgetHost } from '@marketplace/core/widgets/ui';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CONVERSATION_KIND,
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
  ConversationStatus,
} from '@marketplace/entities/conversation/model';
import { ConversationsPageTable } from '../conversations-page-table/conversations-page-table';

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

/** Everything you wrote about, with the newest on top. */
@Component({
  selector: 'communication-conversations-page',
  imports: [
    Alert,
    BulkActions,
    ConversationsPageTable,
    ErrorMessage,
    KindWays,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    WidgetHost,
  ],
  templateUrl: './conversations-page.html',
})
export class ConversationsPage {
  protected readonly conversationKind = CONVERSATION_KIND;
  /** From the address: somebody pressed “Write a message” on this one. */
  readonly listingId = input<string>();
  protected readonly form = {
    widget: 'communication/messages/contact-seller',
  };
  private readonly store = inject(MessagesStore);

  protected readonly address = injectListAddress({
    sort: '-lastMessageAt',
    filters: ['status', 'kind'],
  });
  protected readonly list = keepShowing(this.store.list(this.address.request));
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Conversations',
      description: 'Everything you wrote about, with the newest on top.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ConversationStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }

  /** On a board it can be any column. Only what may follow happens. */
  protected moveThese(ids: readonly string[], status: string): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status as ConversationStatus);
  }
}
