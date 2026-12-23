import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';
import { provideSegmentRepositoryFake } from '@marketplace/entities/segment/testing';
import { TriggeredMessagesStore } from './triggered-messages-store';

describe(TriggeredMessagesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, messageTemplateFake } = createStore();
    messageTemplateFake.setMessageTemplates(messageTemplateMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(messageTemplateMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'review', label: 'Send for review' });
    expect(
      store.steps(messageTemplateMother.build({ status: 'archived' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, messageTemplateFake } = createStore();
    const messageTemplate = messageTemplateMother.build({ status: 'draft' });
    messageTemplateFake.setMessageTemplates([messageTemplate]);

    await expect(store.move(messageTemplate, 'review')).resolves.toMatchObject({
      status: 'review',
    });

    expect(messageTemplateFake.getMessageTemplates()).toMatchObject([
      { status: 'review' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('set-up-a-trigger', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'personalization/triggered-messages/set-up-a-trigger',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/personalization/triggered-messages/set-sending-limits';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-sending-limits'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-sending-limits', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideMessageTemplateRepositoryFake(),
        provideSegmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TriggeredMessagesStore),
      api: TestBed.inject(ApiClientFake),
      messageTemplateFake: TestBed.inject(MessageTemplateRepositoryFake),
    };
  }
});
