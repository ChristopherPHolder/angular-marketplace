import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { HeaderAndFooter } from './header-and-footer';

describe(HeaderAndFooter, () => {
  it('names the button that opens the menu on a phone', async () => {
    mountTemplate(HeaderAndFooter, 'frame');
    const menu = await screen.findByRole('navigation', { name: 'Main menu' });

    const button = screen.getByRole('button', { name: 'Menu' });

    await expect.poll(() => menu.id).toBeTruthy();
    expect(button.getAttribute('popovertarget')).toBe(menu.id);
  });

  it('takes the colors of the market for its header where the market wants that', async () => {
    mountTemplate(HeaderAndFooter, 'frame', {
      options: { header: 'coloured' },
    });

    await expect
      .poll(
        () =>
          document.querySelector<HTMLElement>('layout-frame-header-and-footer')
            ?.dataset['headerLook'],
      )
      .toBe('coloured');
  });

  it('skips to the content', async () => {
    mountTemplate(HeaderAndFooter, 'frame');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Skip to content' }),
    );

    expect(document.activeElement).toBe(screen.getByRole('main'));
  });
});
