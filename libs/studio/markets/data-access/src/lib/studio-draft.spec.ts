import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import {
  marketMother,
  provideMarket,
  useMarket,
} from '@marketplace/core/configuration/testing';
import { Changes, StudioDraft } from './studio-draft';

const published = marketMother.sneakers();
const { theme } = published;
const DRAFT = 'markets/sneakers/draft';

describe(StudioDraft, () => {
  it('lays what is saved and what is edited over what people see', async () => {
    const { draft } = await openDraft({ frame: 'bottom-tabs' });

    draft.edit({ name: 'Sole Trade Vienna' });

    expect(draft.configuration()).toMatchObject({
      name: 'Sole Trade Vienna',
      frame: 'bottom-tabs',
      currency: published.currency,
    });
    expect(draft.waiting()).toEqual(['frame']);
    expect(draft.unsaved()).toEqual(['name']);
  });

  it('knows when a change was taken back by hand', async () => {
    const { draft } = await openDraft();

    draft.edit({ theme: { ...theme, radius: '12px' } });
    expect(draft.isEdited('theme')).toBe(true);
    draft.edit({ theme: { ...theme } });

    expect(draft.isEdited('theme')).toBe(false);
  });

  it('goes back and forth through the changes of some sections', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    onTestFinished(() => void vi.useRealTimers());
    const { draft } = await openDraft({ name: 'Saved' });
    const change = (changes: Changes) => {
      vi.advanceTimersByTime(1000);
      draft.edit(changes);
    };
    change({ name: 'First' });
    change({ frame: 'bottom-tabs' });
    change({ name: 'Second' });

    draft.go('back', 'name');
    expect(draft.configuration()?.name).toBe('First');
    draft.go('back', 'name');
    expect(draft.configuration()?.name).toBe('Saved');
    expect(draft.unsaved()).toEqual(['frame']);
    expect(draft.canGo('back', 'name')).toBe(false);

    draft.go('forward', 'name');
    expect(draft.configuration()?.name).toBe('First');
    change({ name: 'Third' });
    expect(draft.canGo('forward', 'name')).toBe(false);
  });

  it('takes back what a slider changed as one step', async () => {
    const { draft } = await openDraft();
    for (const radius of ['1px', '2px', '3px']) {
      draft.edit({ theme: { ...theme, radius } });
    }

    draft.go('back', 'theme');

    expect(draft.isEdited('theme')).toBe(false);
  });

  it('saves only the sections it is asked for', async () => {
    const { draft, api } = await openDraft();
    api.onPost(DRAFT, saved(2, { name: 'New' }));
    draft.edit({ name: 'New', frame: 'side-menu' });

    await draft.save('name');

    expect(api.writes).toMatchObject([
      { path: DRAFT, body: { revision: 1, changes: { name: 'New' } } },
    ]);
    expect(draft.unsaved()).toEqual(['frame']);
    expect(draft.waiting()).toEqual(['name']);
  });

  it('keeps what was typed when saving fails', async () => {
    const { draft, api } = await openDraft();
    api.fail('POST', DRAFT, 409);
    draft.edit({ name: 'New' });

    await expect(draft.save('name')).rejects.toMatchObject({ status: 409 });

    expect(draft.unsaved()).toEqual(['name']);
  });

  it('gives a section back to what people see', async () => {
    const { draft, api } = await openDraft({ frame: 'bottom-tabs' });
    api.onPost(DRAFT, saved(2, {}));

    await draft.discard('frame');

    expect(api.writes).toMatchObject([{ body: { changes: { frame: null } } }]);
    expect(draft.configuration()?.frame).toBe(published.frame);
  });

  it('reads the versions again after publishing', async () => {
    const { draft, api } = await openDraft({ name: 'New' });
    const path = 'markets/sneakers/versions';
    api.onGet(path, [{ number: 1, sections: [] }]);
    const versions = TestBed.runInInjectionContext(() => draft.versions());
    await expect.poll(() => versions.value()).toHaveLength(1);

    api.onGet(path, [{ number: 2 }, { number: 1 }]);
    api.onPost(path, { number: 2 });
    api.onGet(DRAFT, {
      ...saved(2, {}),
      published: { ...published, name: 'New' },
    });
    await draft.publish('A new name');

    expect(api.writes).toMatchObject([
      { path, body: { revision: 1, note: 'A new name' } },
    ]);
    await expect.poll(() => versions.value()).toHaveLength(2);
    await expect.poll(() => draft.published()?.name).toBe('New');
    expect(draft.waiting()).toEqual([]);
  });

  it('forgets the edits of a market when another one opens', async () => {
    const { draft, api } = await openDraft();
    draft.edit({ name: 'New' });
    const homes = marketMother.homes();
    api.onGet(`markets/${homes.market}/draft`, {
      ...saved(1, {}),
      published: homes,
    });

    useMarket(homes);

    await expect.poll(() => draft.configuration()?.name).toBe(homes.name);
    expect(draft.unsaved()).toEqual([]);
  });

  it('previews every decision until the market opens, then only what is edited', async () => {
    const changes = { frame: 'side-menu', theme: { radius: '12px' } };
    const { draft, api } = await openDraft(changes);
    expect(draft.toPreview('theme')).toEqual({ theme: changes.theme });

    api.onGet(DRAFT, { ...saved(1, changes), isOpen: false });
    draft.reload();

    await expect.poll(() => draft.toPreview('theme')).toEqual(changes);
  });

  const saved = (revision: number, changes: object) => ({
    revision,
    published,
    changes,
    problems: [],
  });

  async function openDraft(changes: object = {}) {
    TestBed.configureTestingModule({
      providers: [provideApiClientFake(), provideMarket(published)],
    });
    const api = TestBed.inject(ApiClientFake).onGet(DRAFT, saved(1, changes));
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    return { draft, api };
  }
});
