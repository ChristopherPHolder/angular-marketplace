import { TestBed } from '@angular/core/testing';
import { RouteRepository } from '@marketplace/entities/route/data-access';
import { readRoute } from '@marketplace/entities/route/model';
import {
  RouteRepositoryFake,
  provideRouteRepositoryFake,
} from './route-repository.fake';
import { routeMother } from './route.mother';

describe(RouteRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createRouteRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createRouteRepositoryFake();

    const created = await repository.create(routeMother.build());

    expect(fake.getRoutes()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createRouteRepositoryFake();
    fake.setRoutes([routeMother.build({ status: 'planned' })]);

    await expect(
      repository.change('demo:1', { status: 'finished' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'driving' }),
    ).toMatchObject({ status: 'driving' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createRouteRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createRouteRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('routeMother', () => {
  it('makes complete ones that all differ', () => {
    const all = routeMother.list(12);

    expect(all.map(readRoute)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createRouteRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideRouteRepositoryFake()] });
  const fake = TestBed.inject(RouteRepositoryFake);
  fake.setRoutes(routeMother.list(5));
  return { fake, repository: TestBed.inject(RouteRepository) };
}
