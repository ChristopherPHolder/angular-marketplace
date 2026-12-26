import { Service, inject, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  Plant,
  PlantRepositoryFake,
  plantMother,
} from '@marketplace/core/kinds/testing';
import { signIn, signOut } from '@marketplace/core/session/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { KindLoader } from './kind-loader';
import { KindStore } from './kind-store';

@Service()
class PlantLoader extends KindLoader<Plant> {
  protected readonly repository = inject(PlantRepositoryFake);
}

@Service()
class PlantsStore extends KindStore<Plant> {
  protected readonly domain = 'garden/plants';
  protected readonly loader = inject(PlantLoader);
  protected readonly repository = inject(PlantRepositoryFake);
  protected override readonly moves = ['ready', 'sold'] as const;
  protected override readonly always = { filters: { light: 'sun' } };
  protected override readonly hears = ['plant.delivered'];
  protected override readonly tells = [
    {
      on: 'sold',
      topic: 'plant.sold',
      text: '{what} is sold',
      value: 'name',
      action: { label: 'Look at it', name: 'plant.open', param: 'plantId' },
    },
  ];
}

describe(KindStore, () => {
  it('lists what the domain is about, and again after every change', async () => {
    const { store, run } = setup([
      plantMother.build({ id: 'demo:1', light: 'sun' }),
      plantMother.build({ id: 'demo:2', light: 'shade' }),
    ]);
    const list = run(() => store.list());
    await expect.poll(() => list.value()?.total).toBe(1);

    await store.add({ name: 'Mint', light: 'sun' });

    await expect.poll(() => list.value()?.total).toBe(2);
  });

  it('loads again when it hears something, and keeps the old ones until then', async () => {
    const { store, plants, run } = setup(plantMother.list(1, { light: 'sun' }));
    const list = run(() => store.list());
    await expect.poll(() => list.value()?.total).toBe(1);

    plants.set(plantMother.list(2, { light: 'sun' }));
    TestBed.inject(Notifications).push({
      topic: 'plant.delivered',
      text: 'Somebody brought another one',
    });
    TestBed.tick();

    expect(list.isLoading()).toBe(true);
    expect(list.value()?.total).toBe(1);
    await expect.poll(() => list.value()?.total).toBe(2);
  });

  it('shows at once what a list knew about one, and only to the same person', async () => {
    const { store, run } = setup([
      plantMother.build({ id: 'demo:1', light: 'sun' }),
    ]);
    signIn();
    const list = run(() => store.list());
    await expect.poll(() => list.value()?.total).toBe(1);

    const known = run(() => [store.one(() => 'demo:1'), store.list()] as const);
    expect(known[0].value()?.id).toBe('demo:1');
    expect(known[1].value()?.total).toBe(1);

    signOut();
    expect(run(() => store.list()).hasValue()).toBe(false);
  });

  it('waits for a request, and counts without loading them all', async () => {
    const { store, run } = setup(plantMother.list(4, { light: 'sun' }));
    const request = signal<object | undefined>(undefined);
    const list = run(() => store.list(request));
    const count = run(() => store.count());
    await expect.poll(() => count()).toBe(4);
    expect(list.hasValue()).toBe(false);

    request.set({ pageSize: 2 });

    await expect.poll(() => list.value()?.items).toHaveLength(2);
  });

  it('offers only the steps that come next, in the words of the kind', () => {
    const { store } = setup([]);

    expect(store.steps(plantMother.build({ status: 'growing' }))).toEqual([
      { value: 'ready', label: 'Put on sale' },
    ]);
    expect(store.steps(plantMother.build({ status: 'ready' }))).toEqual([
      { value: 'sold', label: 'Sold', isFinal: true },
    ]);
    expect(store.steps(plantMother.build({ status: 'sold' }))).toEqual([]);
  });

  it('tells the others what became of one', async () => {
    const plant = plantMother.build({ id: 'demo:7', status: 'ready' });
    const { store, plants } = setup([plant]);

    await store.move(plant, 'sold');

    expect(plants.all()).toEqual([{ ...plant, status: 'sold' }]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      {
        topic: 'plant.sold',
        values: { what: 'Aloe' },
        action: { params: { plantId: 'demo:7' } },
      },
    ]);
  });

  it('removes several at once', async () => {
    const { store, plants } = setup(plantMother.list(3));

    await store.remove(new Set(['demo:1', 'demo:3']));

    expect(plants.all().map(({ id }) => id)).toEqual(['demo:2']);
  });
});

describe('what every domain can do', () => {
  it('sends a form, and keeps what was chosen on a page', async () => {
    const { store } = setup([]);

    await store.send('advice', { question: 'Why is it brown?' }, 'demo:4');
    await store.keep('reminders', { water: 'weekly' });

    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([
      {
        path: 'markets/garden/requests',
        body: {
          kind: 'garden/plants/advice',
          about: 'demo:4',
          answers: { question: 'Why is it brown?' },
        },
      },
      {
        path: 'markets/garden/settings/garden/plants/reminders',
        body: { water: 'weekly' },
      },
    ]);
  });
});

function setup(all: readonly Plant[]) {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'garden' }), provideApiClientFake()],
  });
  const plants = TestBed.inject(PlantRepositoryFake);
  plants.set(all);
  return {
    plants,
    store: TestBed.inject(PlantsStore),
    run: <T>(does: () => T) => TestBed.runInInjectionContext(does),
  };
}
