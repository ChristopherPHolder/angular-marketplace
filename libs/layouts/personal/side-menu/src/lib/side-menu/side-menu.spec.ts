import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { SideMenu } from './side-menu';

describe(SideMenu, () => {
  it('names the button that opens the menu on a phone', async () => {
    mountTemplate(SideMenu, 'personal');
    const menu = await screen.findByRole('navigation', {
      name: 'Your account',
    });

    const button = screen.getByRole('button', { name: 'Your account' });

    await expect.poll(() => menu.id).toBeTruthy();
    expect(button.getAttribute('popovertarget')).toBe(menu.id);
  });
});
