import { TestBed } from '@angular/core/testing';
import { AppBuildingBlocks } from './app-building-blocks';

describe(AppBuildingBlocks, () => {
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

  function blocks() {
    TestBed.configureTestingModule({ providers: [AppBuildingBlocks] });
    return TestBed.inject(AppBuildingBlocks);
  }
});
