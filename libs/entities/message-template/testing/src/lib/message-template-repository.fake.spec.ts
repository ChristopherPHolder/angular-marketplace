import { TestBed } from '@angular/core/testing';
import { MessageTemplateRepository } from '@marketplace/entities/message-template/data-access';
import { readMessageTemplate } from '@marketplace/entities/message-template/model';
import {
  MessageTemplateRepositoryFake,
  provideMessageTemplateRepositoryFake,
} from './message-template-repository.fake';
import { messageTemplateMother } from './message-template.mother';

describe(MessageTemplateRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createMessageTemplateRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createMessageTemplateRepositoryFake();

    const created = await repository.create(messageTemplateMother.build());

    expect(fake.getMessageTemplates()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createMessageTemplateRepositoryFake();
    fake.setMessageTemplates([
      messageTemplateMother.build({ status: 'draft' }),
    ]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'review' }),
    ).toMatchObject({ status: 'review' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createMessageTemplateRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createMessageTemplateRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('messageTemplateMother', () => {
  it('makes complete ones that all differ', () => {
    const all = messageTemplateMother.list(12);

    expect(all.map(readMessageTemplate)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createMessageTemplateRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideMessageTemplateRepositoryFake()],
  });
  const fake = TestBed.inject(MessageTemplateRepositoryFake);
  fake.setMessageTemplates(messageTemplateMother.list(5));
  return { fake, repository: TestBed.inject(MessageTemplateRepository) };
}
