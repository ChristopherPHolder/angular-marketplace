import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { SideMenuDesktop } from './side-menu-desktop/side-menu-desktop';
import { readSideMenuOptions } from './side-menu-options';
import { SideMenuPhone } from './side-menu-phone/side-menu-phone';
import { SideMenuSettings } from './side-menu-settings/side-menu-settings';
import { SideMenuSkeleton } from './side-menu-skeleton/side-menu-skeleton';

describe.each([
  ['phone', SideMenuPhone],
  ['desktop', SideMenuDesktop],
])('side-menu on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the header', 'the main', 'the navigation', 'the side']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('side-menu options', () => {
  it('unfolds the menu from the start', async () => {
    mountLayout(SideMenuPhone, { menuOpen: true });

    const menu = await screen.findByRole<HTMLDetailsElement>('group');
    expect(menu.open).toBe(true);
    expect(within(menu).getByRole('navigation').textContent).toBe(
      'the navigation',
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readSideMenuOptions({ side: 'nonsense', menuOpen: 'nonsense' }),
    ).toEqual({ side: 'start', menuOpen: false });
  });
});

describe(SideMenuSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SideMenuSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Start with the menu unfolded on phones'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      menuOpen: true,
    });
  });
});

describe(SideMenuSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SideMenuSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { header, navigation, main, side } : { main },
        }
      "
    />
  `,
})
class Page {
  readonly layout = input.required<Type<unknown>>();
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountLayout(
  layout: Type<unknown>,
  options: Options = {},
  full = true,
) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('layout', () => layout),
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    getSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent)
        .sort(),
  };
}
