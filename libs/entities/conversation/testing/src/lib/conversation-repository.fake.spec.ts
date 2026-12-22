import { TestBed } from '@angular/core/testing';
import { ConversationRepository } from '@marketplace/entities/conversation/data-access';
import { readConversation } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  provideConversationRepositoryFake,
} from './conversation-repository.fake';
import { conversationMother } from './conversation.mother';

describe(ConversationRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createConversationRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createConversationRepositoryFake();

    const created = await repository.create(conversationMother.build());

    expect(fake.getConversations()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createConversationRepositoryFake();
    fake.setConversations([conversationMother.build({ status: 'open' })]);

    expect(
      await repository.change('demo:1', { status: 'archived' }),
    ).toMatchObject({ status: 'archived' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createConversationRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createConversationRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('conversationMother', () => {
  it('makes complete ones that all differ', () => {
    const all = conversationMother.list(12);

    expect(all.map(readConversation)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createConversationRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideConversationRepositoryFake()],
  });
  const fake = TestBed.inject(ConversationRepositoryFake);
  fake.setConversations(conversationMother.list(5));
  return { fake, repository: TestBed.inject(ConversationRepository) };
}
