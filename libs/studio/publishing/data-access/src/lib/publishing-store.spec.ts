import { TestBed } from '@angular/core/testing';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { PublishingStore } from './publishing-store';

describe(PublishingStore, () => {
  it('lists what is saved, and what is only in this window', async () => {
    const { store, draft } = await openStore();
    draft.edit({ name: 'Two Feet' });
    await draft.save('name');
    draft.edit({ currency: 'CHF' });

    expect(store.changes()).toMatchObject([
      { label: 'Name', isUnsaved: false, lines: [{ after: 'Two Feet' }] },
      { label: 'Currency', isUnsaved: true, lines: [{ after: 'CHF' }] },
    ]);
  });

  it('gives a section back to what people see', async () => {
    const { store, draft, backend } = await openStore();
    draft.edit({ name: 'Two Feet' });
    await draft.save('name');
    draft.edit({ currency: 'CHF' });

    await store.discard('name');
    await store.discard('currency');

    expect(store.changes()).toEqual([]);
    expect(backend.saved).toEqual({});
  });

  it('says next to a section what is wrong with it', async () => {
    const { store, draft, backend } = await openStore();
    backend.setProblems({ section: 'frame', text: 'There is no such frame' });
    draft.edit({ frame: 'nowhere' });
    await draft.save('frame');

    expect(store.changes()).toMatchObject([
      { section: 'frame', problems: ['There is no such frame'] },
    ]);
  });

  async function openStore() {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
    const store = TestBed.inject(PublishingStore);
    await expect.poll(() => store.changes()).toEqual([]);
    return {
      store,
      draft: TestBed.inject(StudioDraft),
      backend: TestBed.inject(StudioBackendFake),
    };
  }
});
