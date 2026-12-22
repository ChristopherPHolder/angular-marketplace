import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { SideMenuSettings } from './side-menu-settings/side-menu-settings';
import { SideMenuSkeleton } from './side-menu-skeleton/side-menu-skeleton';
import { SideMenu } from './side-menu/side-menu';

describe(SideMenu, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation side main');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('names the button that opens the menu on a phone', async () => {
    mountPage();
    const menu = await screen.findByRole('navigation', {
      name: 'Your account',
    });

    const button = screen.getByRole('button', { name: 'Your account' });

    await expect.poll(() => menu.id).toBeTruthy();
    expect(button.getAttribute('popovertarget')).toBe(menu.id);
  });
});

describe(SideMenuSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SideMenuSettings, {
      bindings: [
        inputBinding('options', () => ({ side: 'nonsense', card: 'nonsense' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Put the extra part on a card',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      side: 'start',
      card: false,
    });
  });
});

describe(SideMenuSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SideMenuSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [SideMenu],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <layout-personal-side-menu
      [options]="options()"
      [slots]="
        full()
          ? {
              header: { content: header },
              navigation: { content: navigation },
              main: { content: main },
              side: { content: side },
            }
          : { main: { content: main } }
      "
    />
  `,
})
class Page {
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountPage(options: Options = {}, { full = true } = {}) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    /** In the order of the page, which screen readers follow too. */
    readSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent?.slice(4))
        .join(' '),
  };
}
