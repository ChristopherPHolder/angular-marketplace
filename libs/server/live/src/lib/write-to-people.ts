import { randomUUID } from 'node:crypto';
import { NotificationSource } from '@marketplace/core/notifications/contract';
import { NewNotification } from '@marketplace/core/notifications/util';
import { OpenMarket } from '@marketplace/server/open-market';

/** What a market shows this quietly isn't worth an email. */
const QUIET = ['inbox', 'nothing'];

/** An email for somebody who isn't looking at the app right now. */
export async function writeTo(
  personId: string,
  notification: NewNotification,
  { configuration, data }: OpenMarket,
): Promise<void> {
  const rule = configuration.notifications.find(
    ({ topic }) => topic === notification.topic,
  );
  if (rule && QUIET.includes(rule.show)) return;
  const source = data.service<NotificationSource>('notifications');
  if (!source?.channels.includes('email')) return;
  await source.deliver({
    to: personId,
    by: 'email',
    message: { ...notification, id: randomUUID() },
  });
}
