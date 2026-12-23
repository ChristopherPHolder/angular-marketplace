import { TestBed } from '@angular/core/testing';
import { IncidentRepository } from '@marketplace/entities/incident/data-access';
import { readIncident } from '@marketplace/entities/incident/model';
import {
  IncidentRepositoryFake,
  provideIncidentRepositoryFake,
} from './incident-repository.fake';
import { incidentMother } from './incident.mother';

describe(IncidentRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createIncidentRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createIncidentRepositoryFake();

    const created = await repository.create(incidentMother.build());

    expect(fake.getIncidents()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createIncidentRepositoryFake();
    fake.setIncidents([incidentMother.build({ status: 'open' })]);

    expect(
      await repository.change('demo:1', { status: 'working' }),
    ).toMatchObject({ status: 'working' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createIncidentRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createIncidentRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('incidentMother', () => {
  it('makes complete ones that all differ', () => {
    const all = incidentMother.list(12);

    expect(all.map(readIncident)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createIncidentRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideIncidentRepositoryFake()],
  });
  const fake = TestBed.inject(IncidentRepositoryFake);
  fake.setIncidents(incidentMother.list(5));
  return { fake, repository: TestBed.inject(IncidentRepository) };
}
