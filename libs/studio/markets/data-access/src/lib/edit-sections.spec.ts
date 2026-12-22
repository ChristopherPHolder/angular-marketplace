import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import {
  marketMother,
  provideMarket,
} from '@marketplace/core/configuration/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { editSections } from './edit-sections';
import { StudioDraft } from './studio-draft';

const DRAFT = 'markets/sneakers/draft';

describe(editSections, () => {
  it('knows only about its own part of the draft', async () => {
    const { editing, draft } = await startEditing();
    expect(editing.isWaiting()).toBe(true);

    draft.edit({ name: 'Another name' });
    expect(editing.isUnsaved()).toBe(false);
    draft.edit({ modules: [] });
    expect(editing.isUnsaved()).toBe(true);

    editing.discard();
    expect(draft.unsaved()).toEqual(['name']);
  });

  it('says why something could not be saved', async () => {
    const { editing, draft, api } = await startEditing();
    api.fail('POST', DRAFT, 409);
    draft.edit({ modules: [] });

    await editing.save();

    expect(editing.problem()).toContain('Somebody changed this');
    expect(editing.isUnsaved()).toBe(true);
  });

  it('is only for people who may change it', async () => {
    const { editing } = await startEditing(['studio.modules.view']);

    expect(editing.canManage()).toBe(false);
  });

  async function startEditing(permissions = ['studio.modules.manage']) {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        provideMarket(marketMother.sneakers()),
        provideSignedInUser({ id: 'ada', name: 'Ada Field', permissions }),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(DRAFT, {
      revision: 1,
      published: marketMother.sneakers(),
      changes: { modules: ['purchase/bag'] },
      problems: [],
    });
    const draft = TestBed.inject(StudioDraft);
    const editing = TestBed.runInInjectionContext(() =>
      editSections('studio.modules.manage', 'modules'),
    );
    await expect.poll(editing.isLoaded).toBe(true);
    return { editing, draft, api };
  }
});
