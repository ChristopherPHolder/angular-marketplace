import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { FiltersOnTop } from './filters-on-top';

describe(FiltersOnTop, () => {
  it('places every slot once', async () => {
    mountTemplate(FiltersOnTop, 'results');

    await expect
      .poll(readPlaced)
      .toEqual(['summary', 'map', 'filters', 'main', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(FiltersOnTop, 'results', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('opens the map above the list', async () => {
    mountTemplate(FiltersOnTop, 'results');
    const button = await screen.findByRole('button', { name: 'Show the map' });
    expect(screen.queryByRole('region', { name: 'Map' })).toBeNull();

    await userEvent.click(button);

    expect(
      (await screen.findByRole('region', { name: 'Map' })).textContent,
    ).toBe('the map');
    expect(button.getAttribute('aria-expanded')).toBe('true');
  });
});
