import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ConversationRepositoryFake,
  conversationMother,
  provideConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { LiveChatStore } from './live-chat-store';

describe(LiveChatStore, () => {
  it('lists again after something was removed', async () => {
    const { store, conversationFake } = createStore();
    conversationFake.setConversations(conversationMother.list(3));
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
      store.steps(conversationMother.build({ status: 'open' })),
    ).toContainEqual({ value: 'archived', label: 'Archive' });
  });

  it('takes a step', async () => {
    const { store, conversationFake } = createStore();
    const conversation = conversationMother.build({ status: 'open' });
    conversationFake.setConversations([conversation]);

    await expect(store.move(conversation, 'archived')).resolves.toMatchObject({
      status: 'archived',
    });

    expect(conversationFake.getConversations()).toMatchObject([
      { status: 'archived' },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/helpdesk/live-chat/configure-chat-hours';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('configure-chat-hours'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('configure-chat-hours', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideConversationRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LiveChatStore),
      api: TestBed.inject(ApiClientFake),
      conversationFake: TestBed.inject(ConversationRepositoryFake),
    };
  }
});
