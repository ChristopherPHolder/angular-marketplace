import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { NotificationSource } from '@marketplace/entities/notification/contract';
import {
  Notification,
  NotificationDraft,
  canNotificationBecome,
  notificationTitle,
  selectNotifications,
} from '@marketplace/entities/notification/model';

import { NotificationRecord, makeNotifications } from './make-notifications';

/** Notifications that live in memory. What people change stays until the server stops. */
export function createDemoNotificationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): NotificationSource {
  const demo = connection.market(market);

  const settle = (item: NotificationRecord): Notification => ({
    ...item,
    recipientName: demo.nameOf('user', item.recipientId),
    readAt: item.readAt ?? (item.status === 'read' ? demo.at(0) : undefined),
  });
  const table = demo.table<Notification>(
    'notification',
    notificationTitle,
    (start, chance) => makeNotifications(start, chance).map(settle),
  );

  return demoSource<Notification, NotificationDraft, NotificationRecord>({
    label: 'notification',
    table,
    select: selectNotifications,
    begin: (draft, id) => ({
      status: 'unread',
      sentAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canNotificationBecome,
  });
}
