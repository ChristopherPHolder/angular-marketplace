import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoConversationSource } from './create-demo-conversation-source';

describe(createDemoConversationSource, () => {
  it.effect('names a guest, who has no account, wherever they wrote', () =>
    Effect.gen(function* () {
      const source = createDemoConversationSource(
        mergeConfiguration({ market: 'harbour' }),
        createDemoConnection({ firstDay: fixedClock().now() }),
      );

      const made = yield* source.create({
        subject: 'About the boat',
        startedById: '',
        withId: 'demo:2',
        kind: 'private',
        guest: { name: 'Rune', email: 'rune@mail.invalid' },
        messages: [
          {
            id: '1',
            authorId: '',
            authorName: '',
            text: 'Does it float?',
            sentAt: '2026-03-09T11:00:00Z',
          },
        ],
      });

      expect(made).toMatchObject({
        startedByName: 'Rune',
        messages: [{ authorName: 'Rune' }],
      });
    }),
  );
});
