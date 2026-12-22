import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Dashboard } from './dashboard';

describe(Dashboard, () => {
  it('places every slot once', async () => {
    mountTemplate(Dashboard, 'frame');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'main', 'aside', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Dashboard, 'frame', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('folds the panel', async () => {
    mountTemplate(Dashboard, 'frame');
    const panel = await screen.findByRole<HTMLDetailsElement>('group');
    await expect.poll(() => panel.open).toBe(true);

    await userEvent.click(screen.getByText('Overview'));

    expect(panel.open).toBe(false);
  });
});
