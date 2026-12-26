import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { FiltersBeside } from './filters-beside';

describe(FiltersBeside, () => {
  it('starts with the filters folded away', async () => {
    mountTemplate(FiltersBeside, 'results', {
      options: { filtersOpen: false },
    });
    const button = await screen.findByRole('button', { name: 'Show filters' });
    expect(button.getAttribute('aria-expanded')).toBe('false');

    await userEvent.click(button);

    await expect.poll(() => button.textContent?.trim()).toBe('Hide filters');
  });
});
