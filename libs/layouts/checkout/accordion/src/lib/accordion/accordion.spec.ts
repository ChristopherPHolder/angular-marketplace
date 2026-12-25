import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Accordion } from './accordion';

describe(Accordion, () => {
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
