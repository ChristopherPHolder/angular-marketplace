import { TestBed } from '@angular/core/testing';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import {
  BuildingBlocksFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { LayoutsStore } from './layouts-store';

const LISTING = 'listing-details';

describe(LayoutsStore, () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
  });

  it('opens a page, with its template and its places', async () => {
    const { store } = await openStore();

    store.open(LISTING);

    expect(store.page()).toMatchObject({
      template: { kind: 'details', label: 'Two columns' },
      widgets: 3,
    });
    expect(store.places()).toContain('side');
  });

  it('keeps every widget when another kind of template has fewer places', async () => {
    const { store, draft } = await openStore();
    store.open(LISTING);

    store.chooseTemplate({ kind: 'landing', name: 'magazine', label: '' });

    const { template, slots } = store.configuration();
    expect(template).toBe('magazine');
    expect(Object.keys(slots)).toEqual(['main']);
    expect(store.page()?.widgets).toBe(3);
    expect(draft.isEdited('pages')).toBe(true);
  });

  it('says which kind it means when a name exists twice', async () => {
    const tabs = { kind: 'details', name: 'tabs', label: 'Tabs' } as const;
    TestBed.inject(BuildingBlocksFake).setBlocks({
      layouts: [tabs, { ...tabs, kind: 'personal' }],
    });
    const { store } = await openStore();
    store.open(LISTING);

    store.chooseTemplate({ ...tabs, kind: 'personal' });

    expect(store.configuration().template).toBe('personal/tabs');
    expect(store.kind()).toBe('personal');
  });

  it('forgets the options of a frame along with the frame', async () => {
    const { store, draft } = await openStore();
    store.changeFrame({ sticky: true });
    expect(store.frameOptions()).toEqual({ sticky: true });

    store.chooseFrame('bottom-tabs');

    expect(draft.changes()).toMatchObject({ frame: 'bottom-tabs' });
    expect(store.frameOptions()).toEqual({});
  });

  it('starts a page nobody arranged so far', async () => {
    const { store } = await openStore();
    store.open('discovery/landing/landing');
    expect(store.page()?.configuration).toBeUndefined();

    store.change({ slots: { hero: [{ arrange: 'stack', widgets: [] }] } });

    expect(store.page()?.configuration?.slots).toHaveProperty('hero');
    expect(store.kind()).toBe('landing');
  });

  it('starts with what the page shows by itself', async () => {
    const hero = [{ arrange: 'stack', widgets: [{ widget: 'a/b/hero' }] }];
    TestBed.inject(BuildingBlocksFake).setPageStart(
      'discovery/landing/landing',
      { template: 'magazine', slots: { hero } },
    );
    const { store, draft } = await openStore();
    store.open('discovery/landing/landing');
    await expect
      .poll(() => store.page())
      .toMatchObject({ template: { label: 'Magazine' }, widgets: 1 });
    expect(draft.isEdited('pages')).toBe(false);

    store.change({ options: { columns: 2 } });

    expect(draft.configuration()?.pages['discovery/landing/landing']).toEqual({
      template: 'magazine',
      slots: { hero },
      options: { columns: 2 },
    });
  });

  async function openStore() {
    const store = TestBed.inject(LayoutsStore);
    await expect.poll(() => store.isLoaded()).toBe(true);
    return { store, draft: TestBed.inject(StudioDraft) };
  }
});
