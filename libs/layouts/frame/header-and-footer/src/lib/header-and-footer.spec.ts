import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { HeaderAndFooterSettings } from './header-and-footer-settings/header-and-footer-settings';
import { HeaderAndFooterSkeleton } from './header-and-footer-skeleton/header-and-footer-skeleton';
import { HeaderAndFooter } from './header-and-footer/header-and-footer';

describe(HeaderAndFooter, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main aside footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('names the button that opens the menu on a phone', async () => {
    mountPage();
    const menu = await screen.findByRole('navigation', { name: 'Main menu' });

    const button = screen.getByRole('button', { name: 'Menu' });

    await expect.poll(() => menu.id).toBeTruthy();
    expect(button.getAttribute('popovertarget')).toBe(menu.id);
  });

  it('skips to the content', async () => {
    mountPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Skip to content' }),
    );

    expect(document.activeElement).toBe(screen.getByRole('main'));
  });
});

describe(HeaderAndFooterSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(HeaderAndFooterSettings, {
      bindings: [
        inputBinding('options', () => ({
          width: 'nonsense',
          navigation: 'nonsense',
          stickyHeader: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Keep the header in view' }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      width: 'wide',
      navigation: 'beside',
      stickyHeader: false,
    });
  });
});

describe(HeaderAndFooterSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(HeaderAndFooterSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [HeaderAndFooter],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-header-and-footer
      [options]="options()"
      [slots]="
        full()
          ? {
              header: { content: header },
              navigation: { content: navigation },
              main: { content: main },
              aside: { content: aside },
              footer: { content: footer },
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
