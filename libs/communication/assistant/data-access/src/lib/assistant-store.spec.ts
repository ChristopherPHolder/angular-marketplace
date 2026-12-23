import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCaseRepositoryFake } from '@marketplace/entities/case/testing';
import {
  ConversationRepositoryFake,
  conversationMother,
  provideConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { provideGuideRepositoryFake } from '@marketplace/entities/guide/testing';
import { AssistantStore } from './assistant-store';

describe(AssistantStore, () => {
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
    expect(
      store.steps(conversationMother.build({ status: 'archived' })),
    ).toEqual([]);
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideConversationRepositoryFake(),
        provideGuideRepositoryFake(),
        provideCaseRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AssistantStore),
      conversationFake: TestBed.inject(ConversationRepositoryFake),
    };
  }
});
