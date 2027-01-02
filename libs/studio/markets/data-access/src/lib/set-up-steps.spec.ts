import { SET_UP_PAGE, SET_UP_STEPS, findSetUpPlace } from './set-up-steps';

describe(findSetUpPlace, () => {
  it('knows the step of every page below it', () => {
    const place = findSetUpPlace('studio/themes/style-guide');

    expect(place).toMatchObject({
      label: 'Colors and letters',
      number: 3,
      of: SET_UP_STEPS.length,
      back: { path: 'studio/presets' },
      next: { path: 'studio/catalog' },
    });
  });

  it('ends where the market is looked over', () => {
    const last = SET_UP_STEPS.at(-1)?.path ?? '';

    expect(findSetUpPlace(last)).toMatchObject({
      next: undefined,
      overview: SET_UP_PAGE,
    });
    expect(findSetUpPlace(SET_UP_STEPS[0].path)?.back).toBeUndefined();
  });

  it('counts only the steps somebody may open', () => {
    const [basics, , look] = SET_UP_STEPS;

    expect(findSetUpPlace('studio/themes', [basics, look])).toMatchObject({
      number: 2,
      of: 2,
      back: basics,
    });
  });

  it.each(['studio/markets', SET_UP_PAGE, 'studio/themes-of-others', ''])(
    'is on no step at "%s"',
    (address) => {
      expect(findSetUpPlace(address)).toBeUndefined();
    },
  );
});
