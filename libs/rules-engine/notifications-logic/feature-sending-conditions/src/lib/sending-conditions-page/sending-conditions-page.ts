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
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
} from '@marketplace/entities/notification/model';
import { NotificationWays } from '@marketplace/entities/notification/ui';
import { NotificationsLogicStore } from '@marketplace/rules-engine/notifications-logic/data-access';
import { SendingConditionsPageTable } from '../sending-conditions-page-table/sending-conditions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-sentAt', label: 'Newest first' },
  { value: 'sentAt', label: 'Oldest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: NOTIFICATION_STATUSES,
    isMain: true,
  },
  { name: 'tone', label: 'Tone', options: NOTIFICATION_TONE_OPTIONS },
  { name: 'channel', label: 'Sent by', options: NOTIFICATION_CHANNEL_OPTIONS },
];

/** What triggers a message, and what stops it. */
@Component({
  selector: 'rules-engine-sending-conditions-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    NotificationWays,
    PageHeading,
    PageLayout,
    SendingConditionsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './sending-conditions-page.html',
})
export class SendingConditionsPage {
  private readonly store = inject(NotificationsLogicStore);

  protected readonly address = injectListAddress({
    sort: '-sentAt',
    filters: ['status', 'tone', 'channel'],
  });
  protected readonly notifications = this.store.notifications(
    this.address.request,
  );
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Sending conditions',
      description: 'What triggers a message, and what stops it.',
      isPrivate: true,
    }));
  }
}
