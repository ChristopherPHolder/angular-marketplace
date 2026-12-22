import { TestBed } from '@angular/core/testing';
import {
  InteractionBlock,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import {
  BuildingBlocksFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { InteractionsStore } from './interactions-store';

const MENUS: InteractionBlock = {
  name: 'opening-menus',
  label: 'Opening menus',
  choices: [
    { value: 'click', label: 'Click' },
    { value: 'hover', label: 'Hover' },
  ],
  standard: 'click',
};

describe(InteractionsStore, () => {
  it('does the usual when a market says nothing', async () => {
    const { store } = await openStore({});

    expect(store.interactions()).toEqual([
      { block: MENUS, value: 'click', isChanged: false },
    ]);
  });

  it.each<Record<string, string>>([
    {},
    { 'opening-menus': 'click', scrolling: 'snap' },
  ])(
    'is no change to choose something and choose it back, from %o',
    async (interactions) => {
      const { store, draft } = await openStore(interactions);

      store.choose(MENUS, 'hover');
      expect(store.interactions()).toMatchObject([
        { value: 'hover', isChanged: true },
      ]);
      expect(draft.isEdited('interactions')).toBe(true);
      store.choose(MENUS, 'click');

      expect(draft.isEdited('interactions')).toBe(false);
    },
  );

  async function openStore(interactions: Record<string, string>) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ configuration: { interactions } })],
    });
    TestBed.inject(BuildingBlocksFake).setBlocks({ interactions: [MENUS] });
    const store = TestBed.inject(InteractionsStore);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.published()).toBeDefined();
    await expect.poll(() => store.interactions()).toBeDefined();
    return { store, draft };
  }
});
