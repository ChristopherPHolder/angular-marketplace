import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { SideMenu } from './side-menu';

describe(SideMenu, () => {
  it('places every slot once', async () => {
    mountTemplate(SideMenu, 'personal');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'side', 'main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(SideMenu, 'personal', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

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
