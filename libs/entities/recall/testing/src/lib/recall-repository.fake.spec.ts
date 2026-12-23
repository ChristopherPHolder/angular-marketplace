import { TestBed } from '@angular/core/testing';
import { RecallRepository } from '@marketplace/entities/recall/data-access';
import { readRecall } from '@marketplace/entities/recall/model';
import {
  RecallRepositoryFake,
  provideRecallRepositoryFake,
} from './recall-repository.fake';
import { recallMother } from './recall.mother';

describe(RecallRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createRecallRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createRecallRepositoryFake();

    const created = await repository.create(recallMother.build());

    expect(fake.getRecalls()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createRecallRepositoryFake();
    fake.setRecalls([recallMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'done' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createRecallRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createRecallRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('recallMother', () => {
  it('makes complete ones that all differ', () => {
    const all = recallMother.list(12);

    expect(all.map(readRecall)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createRecallRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideRecallRepositoryFake()],
  });
  const fake = TestBed.inject(RecallRepositoryFake);
  fake.setRecalls(recallMother.list(5));
  return { fake, repository: TestBed.inject(RecallRepository) };
}
