import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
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
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MESSAGE_TEMPLATE_STATUSES,
  MessageTemplateStatus,
} from '@marketplace/entities/message-template/model';
import { MessageTemplateWays } from '@marketplace/entities/message-template/ui';
import { TriggeredMessagesStore } from '@marketplace/personalization/triggered-messages/data-access';
import { TriggeredMessagesPageTable } from '../triggered-messages-page-table/triggered-messages-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-sent', label: 'Sent: highest first' },
  { value: '-opened', label: 'Opened: highest first' },
  { value: '-clicked', label: 'Clicked: highest first' },
  { value: '-updatedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: MESSAGE_TEMPLATE_STATUSES,
    isMain: true,
  },
  {
    name: 'purpose',
    label: 'What it is for',
    options: MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  },
  {
    name: 'channel',
    label: 'Sent by',
    options: MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  },
];

/** Messages that send themselves. */
@Component({
  selector: 'personalization-triggered-messages-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MessageTemplateWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TriggeredMessagesPageTable,
  ],
  templateUrl: './triggered-messages-page.html',
})
export class TriggeredMessagesPage {
  private readonly store = inject(TriggeredMessagesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('personalization.triggered-messages.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'purpose', 'channel'],
  });
  protected readonly list = this.store.list(this.address.request);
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
      title: 'Triggered messages',
      description: 'Messages that send themselves.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: MessageTemplateStatus): Promise<void> {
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
  protected moveThese(
    ids: readonly string[],
    status: MessageTemplateStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
