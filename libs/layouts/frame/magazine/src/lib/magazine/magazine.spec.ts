import { screen, within } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Magazine } from './magazine';

describe(Magazine, () => {
  it('names the side column after what the market calls it', async () => {
    mountTemplate(Magazine, 'frame', {
      options: { asideTitle: 'Spring edition' },
    });

    const aside = await screen.findByRole('complementary');
    await expect
      .poll(() => within(aside).getByRole('heading').textContent)
      .toBe('Spring edition');
  });
});
