import { TestBed } from '@angular/core/testing';
import {
  ThemeName,
  findContrastProblems,
  readTheme,
} from '@marketplace/core/theming/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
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

  it('can use a finished theme as a whole', async () => {
    const store = await openStore();

    store.use(READY_THEMES[1].theme);

    expect(store.theme()).toMatchObject(READY_THEMES[1].theme);
  });

  it('makes colors for the night that belong to the day, and takes them back', async () => {
    const store = await openStore();
    const before = store.theme();

    store.addNight();
    expect(store.hasNight()).toBe(true);
    expect(store.time()).toBe('night');
    expect(store.problems()).toEqual([]);
    expect(store.shown()['color-background']).not.toBe('#ffffff');

    store.removeNight();
    expect(store.theme()).toEqual(before);
    expect(store.time()).toBe('day');
  });

  it('makes everything readable at once', async () => {
    const store = await openStore();
    store.set('color-text', '#cccccc');

    store.makeReadable();

    expect(store.problems()).toEqual([]);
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
