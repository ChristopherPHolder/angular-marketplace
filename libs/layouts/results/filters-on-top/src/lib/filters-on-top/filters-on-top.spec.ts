import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { FiltersOnTop } from './filters-on-top';

describe(FiltersOnTop, () => {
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
