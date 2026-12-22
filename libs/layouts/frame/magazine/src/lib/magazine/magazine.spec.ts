import { screen, within } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Magazine } from './magazine';

describe(Magazine, () => {
  it('places every slot once', async () => {
    mountTemplate(Magazine, 'frame');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'main', 'aside', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Magazine, 'frame', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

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
