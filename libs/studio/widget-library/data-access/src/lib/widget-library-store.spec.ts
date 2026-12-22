import { TestBed } from '@angular/core/testing';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import {
  BuildingBlocksFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { WidgetLibraryStore } from './widget-library-store';

const GALLERY = 'listing/details/gallery';

describe(WidgetLibraryStore, () => {
  it('knows where the draft has a widget', async () => {
    const { store } = await openLibrary();

    expect(store.uses().get(GALLERY)).toMatchObject([
      { page: 'listing-details', slot: 'main', section: 0, index: 0 },
    ]);
    expect(store.uses().get('purchase/bag/buy-box')).toHaveLength(1);
  });

  it('changes it in one place, and nothing else', async () => {
    const { store, draft } = await openLibrary();
    const [use] = store.uses().get(GALLERY) ?? [];

    store.change(use, { widget: GALLERY, design: 'full-bleed' });

    const page = draft.configuration()?.pages['listing-details'];
    expect(page?.slots['main'][0].widgets).toEqual([
      { widget: GALLERY, design: 'full-bleed' },
      { widget: 'listing/reviews/review-list' },
    ]);
    expect(page?.slots['side']).toHaveLength(1);
    expect(draft.isEdited('pages')).toBe(true);
  });

  it('says which ones nobody sees, because their module is off', async () => {
    const { store, draft } = await openLibrary();
    const buyBox = store.find('purchase/bag/buy-box');
    expect(buyBox && store.isOn(buyBox)).toBe(true);

    draft.edit({ modules: [] });

    expect(buyBox && store.isOn(buyBox)).toBe(false);
  });

  it('finds what can be chosen about a widget, or that there is nothing', async () => {
    const { store } = await openLibrary();
    TestBed.inject(BuildingBlocksFake).setWidgetSettings(GALLERY, SETTINGS);

    const [settings, none] = TestBed.runInInjectionContext(() => [
      store.settings(() => GALLERY),
      store.settings(() => 'purchase/bag/buy-box'),
    ]);

    await expect.poll(settings).toBe(SETTINGS);
    await expect.poll(none).toBe(null);
  });

  async function openLibrary() {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
    const store = TestBed.inject(WidgetLibraryStore);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    await expect.poll(() => store.widgets()).toBeDefined();
    return { store, draft };
  }
});

const SETTINGS = widgetSettings(
  () => ({ ratio: '1' }),
  [{ name: 'ratio', label: 'Shape', type: 'text' }],
);
