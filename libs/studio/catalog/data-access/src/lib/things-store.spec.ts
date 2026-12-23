import { TestBed } from '@angular/core/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { ThingsStore } from './things-store';

const size = { name: 'size', label: 'Size', type: 'size', options: ['41'] };
const foot = { label: 'My foot', attributes: [size] };

describe(ThingsStore, () => {
  it('starts with what a listing says, without what only sellers need', async () => {
    const store = await openStore();
    const name = store.add('My foot', {
      label: 'Sneaker',
      attributes: [{ ...size, filter: 'list', required: true }],
    });

    expect(name).toBe('my-foot');
    expect(store.kind()).toEqual({ ...foot, name: 'my-foot' });
  });

  it('is held against every kind until somebody chooses', async () => {
    const store = await openStore({ foot });
    expect(comparedWith(store)).toEqual(['sneaker', 'bag']);

    store.goWith('foot', ['bag', 'gone']);
    expect(comparedWith(store)).toEqual(['bag']);

    store.goWith('foot', []);
    expect(comparedWith(store)).toEqual([]);
  });

  it('knows what both say, and where the answers can never match', async () => {
    const store = await openStore({
      foot: { ...foot, attributes: [{ ...size, type: 'number' }] },
    });

    const [sneaker, bag] = store.comparisons();

    expect(sneaker.questions).toHaveLength(1);
    expect(sneaker.questions[0].differences).toContain('type');
    expect(bag.questions).toEqual([]);
  });

  it('offers what the listings ask first', async () => {
    const store = await openStore({
      foot: { label: 'My foot', attributes: [], goesWith: ['sneaker'] },
      bike: { label: 'Bike', attributes: [{ ...size, name: 'wheel' }] },
    });

    expect(store.uses().map(({ name }) => name)).toEqual([
      'size',
      'color',
      'wheel',
    ]);
  });

  const comparedWith = (store: ThingsStore) =>
    store.comparisons().map(({ kind }) => kind.name);

  async function openStore(things: ConfigurationLayer['things'] = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({
          configuration: {
            things,
            catalog: { bag: { label: 'Bag', attributes: [] } },
          },
        }),
      ],
    });
    const store = TestBed.inject(ThingsStore);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    return store;
  }
});
