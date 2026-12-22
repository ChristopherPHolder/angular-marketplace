import { TestBed } from '@angular/core/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { Permissions } from '@marketplace/core/permissions/util';
import {
  BuildingBlocks,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { BuildingBlocksFake } from './building-blocks.fake';
import { provideMarketsFakes } from './provide-markets-fakes';
import { StudioBackendFake } from './studio-backend.fake';

describe(provideMarketsFakes, () => {
  it('keeps what is saved and shows what is published', async () => {
    const { draft, backend } = await openStudio();

    draft.edit({ name: 'Sole Trade Vienna' });
    await draft.save('name');
    expect(backend.saved).toEqual({ name: 'Sole Trade Vienna' });
    expect(backend.published.name).toBe('Sole Trade');

    await draft.publish();
    expect(backend.published.name).toBe('Sole Trade Vienna');
  });

  it('refuses to undo what somebody else did', async () => {
    const { draft, backend } = await openStudio();
    backend.saveElsewhere({ frame: 'bottom-tabs' });

    draft.edit({ name: 'Mine' });

    await expect(draft.save('name')).rejects.toMatchObject({ status: 409 });
  });

  it('may do only what a test allows', () => {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions: ['studio.themes.view'] })],
    });
    const permissions = TestBed.inject(Permissions);

    expect(permissions.can('studio.themes.view')).toBe(true);
    expect(permissions.can('studio.themes.manage')).toBe(false);
  });

  it('is made of what a test says', async () => {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
    TestBed.inject(BuildingBlocksFake).setBlocks({ widgets: [] });

    const { widgets, layouts } = await TestBed.inject(BuildingBlocks).all();

    expect(widgets).toEqual([]);
    expect(layouts.length).toBeGreaterThan(3);
  });

  async function openStudio() {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    expect(TestBed.inject(ApiClientFake).reads).toHaveLength(1);
    return { draft, backend: TestBed.inject(StudioBackendFake) };
  }
});
