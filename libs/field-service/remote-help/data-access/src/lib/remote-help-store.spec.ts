import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBookingRepositoryFake } from '@marketplace/entities/booking/testing';
import {
  ConversationRepositoryFake,
  conversationMother,
  provideConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { RemoteHelpStore } from './remote-help-store';

describe(RemoteHelpStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'start-a-remote-session',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'field-service/remote-help/start-a-remote-session',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideConversationRepositoryFake(),
        provideBookingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RemoteHelpStore),
      api: TestBed.inject(ApiClientFake),
      conversationFake: TestBed.inject(ConversationRepositoryFake),
    };
  }
});
