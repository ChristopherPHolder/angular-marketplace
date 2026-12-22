import { TestBed } from '@angular/core/testing';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { CatalogStore } from './catalog-store';

describe(CatalogStore, () => {
  it('starts a kind with what another one asks', async () => {
    const { store, draft } = await openStore();

    const name = store.add('Boots', 'sneaker');
    store.open(name);

    expect(name).toBe('boots');
    expect(store.kind()?.label).toBe('Boots');
    expect(namesOf(store.kind())).toEqual(['size', 'color']);
    expect(draft.isEdited('catalog')).toBe(true);
  });

  it('asks something new, and takes it back', async () => {
    const { store } = await openStore();

    const name = store.ask('sneaker', { label: 'Size', type: 'text' });
    expect(name).toBe('size-2');
    expect(namesOf(store.kind())).toEqual(['size', 'color', 'size-2']);

    store.drop('sneaker', name);
    expect(namesOf(store.kind())).toEqual(['size', 'color']);
  });

  it('doesn’t ask the same thing twice', async () => {
    const { store } = await openStore();
    const [size] = store.kind()?.attributes ?? [];

    store.take('sneaker', { ...size, label: 'Another size' });

    expect(namesOf(store.kind())).toEqual(['size', 'color']);
  });

  it('makes every kind ask in the same way', async () => {
    const { store } = await openStore();
    store.add('Boots', 'sneaker');
    const [size] = store.kinds()[1].attributes;
    store.changeAttribute('boots', { ...size, options: ['44', '45'] });
    expect(store.uses()[0].differences).toEqual(['options']);

    store.unify({ ...size, options: ['44', '45'] });

    expect(store.uses()[0].differences).toEqual([]);
    expect(store.kinds()[0].attributes[0].options).toEqual(['44', '45']);
  });

  it('forgets a kind', async () => {
    const { store } = await openStore();

    store.remove('sneaker');

    expect(store.kinds()).toEqual([]);
    expect(store.kind()).toBeUndefined();
  });

  const namesOf = (kind: ReturnType<CatalogStore['kind']>) =>
    kind?.attributes.map(({ name }) => name);

  async function openStore() {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
    const store = TestBed.inject(CatalogStore);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    return { store, draft };
  }
});
