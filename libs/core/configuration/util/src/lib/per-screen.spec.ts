import { forScreen } from './per-screen';

describe(forScreen, () => {
  it('uses one setting everywhere', () => {
    expect(forScreen('swiper', 'desktop')).toBe('swiper');
  });

  it('picks the setting for the screen', () => {
    expect(forScreen({ phone: 'swiper', desktop: 'even-grid' }, 'phone')).toBe(
      'swiper',
    );
  });
});
