import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Accordion } from './accordion';

describe(Accordion, () => {
  it('places every slot once', async () => {
    mountTemplate(Accordion, 'checkout');

    await expect
      .poll(readPlaced)
      .toEqual(['progress', 'summary', 'main', 'trust']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Accordion, 'checkout', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('opens the order first', async () => {
    mountTemplate(Accordion, 'checkout', { options: { first: 'summary' } });
    await screen.findByText('the main');

    await expect
      .poll(() =>
        screen
          .getAllByRole<HTMLDetailsElement>('group')
          .map((part) => part.open),
      )
      .toEqual([true, false, false]);
  });
});
