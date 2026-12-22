import { TestBed } from '@angular/core/testing';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { ModulesStore } from './modules-store';

const BAG = 'purchase/bag';
const CHECKOUT = 'purchase/checkout';

describe(ModulesStore, () => {
  it('switches off what cannot work without it', async () => {
    const { store, isOn } = await openStore();
    expect(store.find(BAG)?.neededBy).toMatchObject([{ name: CHECKOUT }]);

    store.switch(BAG, false);

    expect(isOn(BAG)).toBe(false);
    expect(isOn(CHECKOUT)).toBe(false);
  });

  it('switches on what it needs', async () => {
    const { store, isOn } = await openStore();
    store.switch(BAG, false);

    store.switch(CHECKOUT, true);

    expect(isOn(BAG)).toBe(true);
  });

  it('is no change to switch something off and on again', async () => {
    const { store, draft } = await openStore();

    store.switch(CHECKOUT, false);
    expect(store.find(CHECKOUT)?.isChanged).toBe(true);
    store.switch(CHECKOUT, true);

    expect(draft.isEdited('modules')).toBe(false);
  });

  it('knows what a module brings', async () => {
    const { store } = await openStore();

    const { pages, widgets } = store.partsOf('listing/details');

    expect(pages).toMatchObject([{ name: 'listing-details' }]);
    expect(widgets).toMatchObject([{ label: 'Gallery' }]);
  });

  async function openStore() {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
    const store = TestBed.inject(ModulesStore);
    await expect.poll(() => store.modules()).toBeDefined();
    const isOn = (name: string) => store.find(name)?.isOn;
    return { store, draft: TestBed.inject(StudioDraft), isOn };
  }
});
