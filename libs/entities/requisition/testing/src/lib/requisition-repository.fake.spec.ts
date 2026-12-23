import { TestBed } from '@angular/core/testing';
import { RequisitionRepository } from '@marketplace/entities/requisition/data-access';
import { readRequisition } from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
} from './requisition-repository.fake';
import { requisitionMother } from './requisition.mother';

describe(RequisitionRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createRequisitionRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createRequisitionRepositoryFake();

    const created = await repository.create(requisitionMother.build());

    expect(fake.getRequisitions()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createRequisitionRepositoryFake();
    fake.setRequisitions([requisitionMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'approved' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'waiting' }),
    ).toMatchObject({ status: 'waiting' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createRequisitionRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createRequisitionRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('requisitionMother', () => {
  it('makes complete ones that all differ', () => {
    const all = requisitionMother.list(12);

    expect(all.map(readRequisition)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createRequisitionRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideRequisitionRepositoryFake()],
  });
  const fake = TestBed.inject(RequisitionRepositoryFake);
  fake.setRequisitions(requisitionMother.list(5));
  return { fake, repository: TestBed.inject(RequisitionRepository) };
}
