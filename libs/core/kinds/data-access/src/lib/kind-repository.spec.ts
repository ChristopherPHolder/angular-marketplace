import { Service } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PLANT_KIND,
  Plant,
  plantMother,
} from '@marketplace/core/kinds/testing';
import { KindRepository } from './kind-repository';

@Service()
class PlantRepository extends KindRepository<Plant, Partial<Plant>> {
  readonly kind = PLANT_KIND;
}

const PATH = 'markets/garden/plants';

describe(KindRepository, () => {
  it('leaves out what isn’t complete, so one broken entry doesn’t take the list with it', async () => {
    const { api, plants } = setup();
    const [aloe] = plantMother.list(1);
    api.onGet(PATH, { items: [aloe, { id: 'demo:2' }], total: 2, page: 1 });

    expect((await plants.list()).items).toEqual([aloe]);
  });

  it('refuses one that makes no sense', async () => {
    const { api, plants } = setup();
    api.onGet(`${PATH}/demo%3A1`, { id: 'demo:1' });

    await expect(plants.get('demo:1')).rejects.toMatchObject({ status: 502 });
  });

  it('finds many in parts, in the order they were asked for', async () => {
    const { api, plants } = setup();
    const all = plantMother.list(60);
    api.onGet(PATH, ({ params }: { params: Record<string, unknown> }) => ({
      items: all.filter(({ id }) =>
        String(params['ids']).split(',').includes(id),
      ),
    }));
    const ids = ['demo:nowhere', ...all.map(({ id }) => id)].reverse();

    const found = await plants.find(ids);

    expect(found.map(({ id }) => id)).toEqual(ids.slice(0, -1));
    expect(api.reads).toHaveLength(2);
  });
});

function setup() {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'garden' }), provideApiClientFake()],
  });
  return {
    api: TestBed.inject(ApiClientFake),
    plants: TestBed.inject(PlantRepository),
  };
}
