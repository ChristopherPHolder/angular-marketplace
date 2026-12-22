import { screen, within } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { DistractionFree } from './distraction-free';

describe(DistractionFree, () => {
  it('places every slot once', async () => {
    mountTemplate(DistractionFree, 'frame');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'main', 'aside', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(DistractionFree, 'frame', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('puts the menu at the end of the page instead of behind a button', async () => {
    mountTemplate(DistractionFree, 'frame', { options: { menu: 'footer' } });

    const footer = await screen.findByRole('contentinfo');
    expect(within(footer).getByText('the navigation')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Menu' })).toBeNull();
  });
});
