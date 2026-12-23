import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PageStart, SLOT_NAMES } from '@marketplace/core/layout/util';
import { BuildingBlocks } from '@marketplace/studio/markets/data-access';
import { appConfig } from './app.config';

describe('what the studio builds with', () => {
  // Every page and every widget of every area has a file of its own to load.
  vi.setConfig({ testTimeout: 30_000 });

  it('knows every layout there is, and what can be chosen about it', async () => {
    const all = blocks();
    const { layouts } = await all.all();
    expect(layouts.length).toBeGreaterThan(40);

    const options = await all.layoutOptions('arrangement', 'columns');
    expect(options?.fields).toHaveProperty('columns');
  });

  it('finds what can be chosen about a widget', async () => {
    const settings = await blocks().widgetSettings('listing/details/gallery');

    expect(settings?.toAnswers({})).toMatchObject({ ratio: '4 / 3' });
  });

  it('says nothing about what does not exist', async () => {
    const all = blocks();
    await expect(all.layoutOptions('frame', 'x')).resolves.toBe(undefined);
    await expect(all.widgetSettings('a/b/c')).resolves.toBe(undefined);
  });

  it('says of every choice what happens when nobody chooses', async () => {
    const { interactions } = await blocks().all();

    for (const { choices, standard } of interactions) {
      expect(choices.map(({ value }) => value)).toContain(standard);
    }
  });

  it('knows how a page starts that is made of widgets', async () => {
    const start = await blocks().pageStart('company-site/home/company-home');

    expect(start?.template).toBe('story');
    await expect(
      blocks().pageStart('listing/details/listing-details'),
    ).resolves.toBe(undefined);
  });

  it('starts every page with layouts and widgets that exist', async () => {
    const all = blocks();
    const { pages, widgets, layouts } = await all.all();
    const known = new Set([
      ...widgets.map(({ name }) => name),
      ...layouts.map(({ kind, name }) => `${kind}/${name}`),
      ...layouts.map(({ name }) => name),
      ...Object.values(SLOT_NAMES).flat(),
    ]);

    const missing = await Promise.all(
      pages.map(async ({ name }) => {
        const start = await all.pageStart(name);
        return (start ? namesIn(start) : [])
          .filter((one) => !known.has(one))
          .map((one) => `${name}: ${one}`);
      }),
    );

    expect(missing.flat()).toEqual([]);
  });

  function namesIn({ template, slots }: PageStart): readonly string[] {
    const sections = Object.values(slots).flat();
    return [
      template,
      ...Object.keys(slots),
      ...sections.map(({ arrange }) => `arrangement/${arrange}`),
      ...sections.flatMap(({ widgets }) => widgets.map(({ widget }) => widget)),
    ];
  }

  function blocks() {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideApiClientFake()],
    });
    return TestBed.inject(BuildingBlocks);
  }
});
