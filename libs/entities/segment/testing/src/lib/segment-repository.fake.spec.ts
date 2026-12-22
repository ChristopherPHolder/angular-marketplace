import { TestBed } from '@angular/core/testing';
import { SegmentRepository } from '@marketplace/entities/segment/data-access';
import { readSegment } from '@marketplace/entities/segment/model';
import {
  SegmentRepositoryFake,
  provideSegmentRepositoryFake,
} from './segment-repository.fake';
import { segmentMother } from './segment.mother';

describe(SegmentRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createSegmentRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createSegmentRepositoryFake();

    const created = await repository.create(segmentMother.build());

    expect(fake.getSegments()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createSegmentRepositoryFake();
    fake.setSegments([segmentMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createSegmentRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createSegmentRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('segmentMother', () => {
  it('makes complete ones that all differ', () => {
    const all = segmentMother.list(12);

    expect(all.map(readSegment)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createSegmentRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideSegmentRepositoryFake()],
  });
  const fake = TestBed.inject(SegmentRepositoryFake);
  fake.setSegments(segmentMother.list(5));
  return { fake, repository: TestBed.inject(SegmentRepository) };
}
