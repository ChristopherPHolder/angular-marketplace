import { playEntrance } from './entrance';

describe(playEntrance, () => {
  it('starts later for things further down the row', () => {
    const { element, played } = createElement('300ms');

    playEntrance(element, 'one-after-another', { index: 2 });

    expect(played).toEqual([
      expect.objectContaining({ duration: 300, delay: 200 }),
    ]);
  });

  it('plays nothing when the theme has no movement', () => {
    const { element, played } = createElement('0s');

    playEntrance(element, 'slide');

    expect(played).toEqual([]);
  });

  /** jsdom can't animate, so this keeps what it was asked to play. */
  function createElement(motion: string) {
    const played: unknown[] = [];
    const element = document.createElement('div');
    element.style.setProperty('--motion', motion);
    element.animate = (_, options) => {
      played.push(options);
      return {} as Animation;
    };
    return { element, played };
  }
});
