import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Embedded } from './embedded';

describe(Embedded, () => {
  it('shows the menu as a row', async () => {
    mountTemplate(Embedded, 'frame', { options: { menu: 'row' } });

    const menu = await screen.findByRole('navigation', { name: 'Main menu' });
    expect(menu.textContent).toBe('the navigation');
    expect(screen.queryByText('Menu')).toBeNull();
  });
});
