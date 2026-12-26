import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Notification,
  NOTIFICATION_KIND,
  NotificationDraft,
} from '@marketplace/entities/notification/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { NotificationRecord, makeNotifications } from './make-notifications';

/** Notifications that live in memory. What people change stays until the server stops. */
export function createDemoNotificationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Notification, NotificationDraft> {
  const demo = connection.market(market);

  const settle = (item: NotificationRecord, now: string): Notification => ({
    ...item,
    recipientName: demo.nameOf('user', item.recipientId),
    readAt: item.readAt ?? (item.status === 'read' ? now : undefined),
  });
  const table = demo.tableOf(NOTIFICATION_KIND, makeNotifications, settle);

  return demoSource<Notification, NotificationDraft, NotificationRecord>({
    kind: NOTIFICATION_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'unread',
      sentAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
