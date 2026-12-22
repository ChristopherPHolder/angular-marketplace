import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Compact } from './compact';

describe(Compact, () => {
  it('places every slot once', async () => {
    mountTemplate(Compact, 'details');

    await expect
      .poll(readPlaced)
      .toEqual(['media', 'summary', 'actions', 'main', 'side', 'related']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Compact, 'details', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('unfolds everything from the start', async () => {
    mountTemplate(Compact, 'details', { options: { unfolded: true } });

    const folds = async () =>
      (await screen.findAllByText(/Good to know|Similar/)).map(
        (title) => title.closest('details')?.open,
      );

    await expect.poll(folds).toEqual([true, true]);
  });
});
