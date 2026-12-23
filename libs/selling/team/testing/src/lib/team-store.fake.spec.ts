import { TestBed } from '@angular/core/testing';
import { TeamStore } from '@marketplace/selling/team/data-access';
import { provideTeamFakes } from './provide-team-fakes';
import { TeamStoreFake } from './team-store.fake';

describe(TeamStoreFake, () => {
  function setup() {
    TestBed.configureTestingModule({ providers: [provideTeamFakes()] });
    return {
      store: TestBed.inject(TeamStore),
      fake: TestBed.inject(TeamStoreFake),
    };
  }

  it('shows whoever was invited', async () => {
    const { store } = setup();
    const team = TestBed.runInInjectionContext(() => store.team());
    await expect.poll(() => team.value()?.members.length).toBe(3);

    await store.invite({
      name: 'Dana Holt',
      email: 'dana@mail.invalid',
      roleId: 'sales',
    });

    await expect
      .poll(() => team.value()?.members.at(-1)?.name)
      .toBe('Dana Holt');
  });

  it('replaces a role it knows, and adds one it doesn’t', async () => {
    const { store, fake } = setup();

    await store.saveRole('books', { name: 'Numbers', permissions: [] });
    await store.saveRole(undefined, { name: 'Packing', permissions: [] });

    expect(fake.getTeam().roles.map(({ name }) => name)).toEqual([
      'Owner',
      'Sales',
      'Numbers',
      'Packing',
    ]);
  });

  it('can be told to fail', async () => {
    const { store, fake } = setup();
    fake.refuse(503);

    await expect(store.remove('team:2')).rejects.toMatchObject({ status: 503 });
    expect(fake.getTeam().members).toHaveLength(3);
  });
});
