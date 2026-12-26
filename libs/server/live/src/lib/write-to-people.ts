import { randomUUID } from 'node:crypto';
import { Effect } from 'effect';
import { NotificationSource } from '@marketplace/core/notifications/contract';
import { NewNotification } from '@marketplace/core/notifications/util';
import { OpenMarket } from '@marketplace/server/open-market';

/** What a market shows this quietly isn't worth an email. */
const QUIET = ['inbox', 'nothing'];

/** An email for somebody who isn't looking at the app right now. */
export const writeTo = Effect.fn('writeTo')(function* (
  personId: string,
  notification: NewNotification,
  { configuration, data }: Pick<OpenMarket, 'configuration' | 'data'>,
) {
  const rule = (yield* configuration).notifications.find(
    ({ topic }) => topic === notification.topic,
  );
  if (rule && QUIET.includes(rule.show)) return;
  const source = data.service<NotificationSource>('notifications');
  if (!source?.channels.includes('email')) return;
  yield* source.deliver({
    to: personId,
    by: 'email',
    message: { ...notification, id: randomUUID() },
  });
});
