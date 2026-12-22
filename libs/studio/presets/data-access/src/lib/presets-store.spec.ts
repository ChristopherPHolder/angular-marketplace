import { TestBed } from '@angular/core/testing';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { PresetsStore } from './presets-store';

const LANDING = 'discovery/landing/landing';
const OTHER = { template: 'two-columns', slots: {} };
const MARKET = {
  frame: 'side-menu',
  frameOptions: { menu: 'wide' },
  pages: { other: OTHER },
};

describe(PresetsStore, () => {
  it('takes over a look, and leaves pages alone that it does not know', async () => {
    const { store, draft } = await openStore();
    expect(store.current()).toBeUndefined();

    store.try('app-like');

    expect(store.current()?.name).toBe('app-like');
    expect(draft.changes()).toMatchObject({
      frame: 'bottom-tabs',
      frameOptions: {},
      interactions: { 'opening-a-listing': 'side-panel' },
    });
    expect(draft.configuration()?.pages).toMatchObject({
      other: OTHER,
      [LANDING]: { template: 'endless-feed' },
    });
  });

  it('gives back what somebody would rather keep', async () => {
    const { store, draft } = await openStore();
    store.try('app-like');

    store.take('frame', false);
    expect(draft.unsaved()).toEqual(['pages', 'interactions']);

    store.take('frame', true);
    expect(draft.configuration()?.frame).toBe('bottom-tabs');
  });

  it('knows the preset once it is saved', async () => {
    const { store, draft } = await openStore();
    store.try('app-like');

    await draft.save('frame', 'frameOptions', 'pages', 'interactions');

    expect(draft.unsaved()).toEqual([]);
    expect(store.current()?.name).toBe('app-like');
  });

  it('forgets it when somebody undoes it', async () => {
    const { store, draft } = await openStore();
    store.try('app-like');

    draft.undo('frame', 'frameOptions', 'pages', 'interactions');

    expect(store.current()).toBeUndefined();
  });

  async function openStore() {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ configuration: MARKET })],
    });
    const store = TestBed.inject(PresetsStore);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    await expect.poll(() => store.presets()).toBeDefined();
    return { store, draft };
  }
});
