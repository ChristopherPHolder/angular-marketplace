import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { SplitMap } from './split-map';

describe(SplitMap, () => {
  it('places every slot once', async () => {
    mountTemplate(SplitMap, 'results');

    await expect
      .poll(readPlaced)
      .toEqual(['summary', 'filters', 'main', 'footer', 'map']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(SplitMap, 'results', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('pulls the list up over the map', async () => {
    mountTemplate(SplitMap, 'results', { options: { sheet: 'half' } });
    const up = await screen.findByRole<HTMLButtonElement>('button', {
      name: 'More of the list',
    });
    await expect.poll(() => up.disabled).toBe(false);

    await userEvent.click(up);

    await expect.poll(() => up.disabled).toBe(true);
  });
});
