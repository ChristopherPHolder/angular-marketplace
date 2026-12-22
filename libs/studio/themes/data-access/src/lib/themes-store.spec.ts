import { TestBed } from '@angular/core/testing';
import {
  ThemeName,
  findContrastProblems,
  readTheme,
} from '@marketplace/core/theming/util';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { READY_THEMES } from './ready-themes';
import { ThemesStore } from './themes-store';

describe(ThemesStore, () => {
  it('changes one thing and leaves the others', async () => {
    const store = await openStore();

    store.set('radius', '12px');

    expect(store.theme()).toMatchObject({
      'color-primary': '#0f766e',
      radius: '12px',
    });
    expect(store.isEdited()).toBe(true);
  });

  it('gives a value back to the app', async () => {
    const store = await openStore();

    store.set('radius', '');

    expect(store.theme()).not.toHaveProperty('radius');
  });

  it('sees at once what cannot be read', async () => {
    const store = await openStore();
    expect(store.problems()).toEqual([]);

    store.set('color-text', '#cccccc');

    expect(store.problems()[0]).toMatchObject({
      color: 'color-text' satisfies ThemeName,
      on: 'color-background',
    });
  });

  it('saves a draft that nobody else sees', async () => {
    const store = await openStore();
    store.use(READY_THEMES[1].theme);

    await store.save();

    const backend = TestBed.inject(StudioBackendFake);
    expect(backend.saved.theme).toEqual(READY_THEMES[1].theme);
    expect(backend.published.theme['color-primary']).toBe('#0f766e');
    expect(store.isWaiting()).toBe(true);
  });

  it('can borrow from other markets, not from itself', async () => {
    const store = await openStore();

    const others = TestBed.runInInjectionContext(() => store.others());

    await expect
      .poll(() => others().map(({ name }) => name))
      .toEqual(['Hearth']);
  });

  async function openStore() {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
    const store = TestBed.inject(ThemesStore);
    await expect.poll(() => store.isLoaded()).toBe(true);
    return store;
  }
});

describe('READY_THEMES', () => {
  it.each(READY_THEMES)('$name can be read by everybody', ({ theme }) => {
    expect(readTheme(theme).rejected).toEqual([]);
    expect(findContrastProblems(readTheme(theme).theme)).toEqual([]);
  });
});
