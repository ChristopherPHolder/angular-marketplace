import { DateTime, Effect } from 'effect';
import { fillIn } from '@marketplace/core/localization/util';
import { NewNotification } from '@marketplace/core/notifications/util';
import { CHANGE_TOPIC, LiveChange } from '@marketplace/core/realtime/util';
import { OpenMarket } from '@marketplace/server/open-market';
import { LiveHub } from './live-hub';
import { ruleFor } from './rule-for';

/** These wait where people read them anyway, and are counted there. */
const ELSEWHERE = ['message.received'];

/**
 * Puts it into somebody's inbox, where it waits until they look. Whoever is told
 * the same twice, such as that others bid more, only finds the last one. When
 * this fails, they still hear it.
 */
export const keepFor = Effect.fn('keepFor')(
  function* (
    personId: string,
    {
      topic,
      text,
      values,
      detail = '',
      tone = 'neutral',
      link,
    }: NewNotification,
    { name, configuration, data }: OpenMarket,
  ) {
    if (ELSEWHERE.includes(topic)) return;
    const rule = ruleFor(topic, yield* configuration);
    if (rule?.show === 'nothing') return;
    const title = fillIn(text, values);
    const unread = yield* data.all('notification', {
      filters: { recipientId: personId, topic, status: 'unread' },
    });
    const same = unread.find(
      (one) => one['title'] === title && one['link'] === link,
    );
    const sentAt = DateTime.formatIso(yield* DateTime.now);
    const kept = same
      ? yield* data.change('notification', same.id, { sentAt })
      : yield* data.create('notification', {
          title,
          text: detail,
          pattern: { text, values },
          topic,
          tone,
          link,
          recipientId: personId,
          channel: 'inbox',
          status: 'unread',
          sentAt,
        });
    const change: LiveChange = { kind: 'notification', id: kept.id };
    yield* (yield* LiveHub).send(personId, name, CHANGE_TOPIC, change);
  },
  Effect.catchCause((cause) =>
    Effect.logError('Keeping something for somebody', cause),
  ),
);
