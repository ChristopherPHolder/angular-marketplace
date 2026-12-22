import { TestBed } from '@angular/core/testing';
import { GuideRepository } from '@marketplace/entities/guide/data-access';
import { readGuide } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  provideGuideRepositoryFake,
} from './guide-repository.fake';
import { guideMother } from './guide.mother';

describe(GuideRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createGuideRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createGuideRepositoryFake();

    const created = await repository.create(guideMother.build());

    expect(fake.getGuides()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createGuideRepositoryFake();
    fake.setGuides([guideMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'archived' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'published' }),
    ).toMatchObject({ status: 'published' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createGuideRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createGuideRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('guideMother', () => {
  it('makes complete ones that all differ', () => {
    const all = guideMother.list(12);

    expect(all.map(readGuide)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createGuideRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideGuideRepositoryFake()] });
  const fake = TestBed.inject(GuideRepositoryFake);
  fake.setGuides(guideMother.list(5));
  return { fake, repository: TestBed.inject(GuideRepository) };
}
