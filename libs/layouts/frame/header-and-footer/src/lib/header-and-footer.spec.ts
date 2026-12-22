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
import { HeaderAndFooterDesktop } from './header-and-footer-desktop/header-and-footer-desktop';
import { readHeaderAndFooterOptions } from './header-and-footer-options';
import { HeaderAndFooterPhone } from './header-and-footer-phone/header-and-footer-phone';
import { HeaderAndFooterSettings } from './header-and-footer-settings/header-and-footer-settings';
import { HeaderAndFooterSkeleton } from './header-and-footer-skeleton/header-and-footer-skeleton';

describe.each([
  ['phone', HeaderAndFooterPhone],
  ['desktop', HeaderAndFooterDesktop],
])('header-and-footer on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual([
        'the aside',
        'the footer',
        'the header',
        'the main',
        'the navigation',
      ]);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('header-and-footer options', () => {
  it('gives the menu a row of its own', async () => {
    mountLayout(HeaderAndFooterDesktop, { navigation: 'below' });

    const header = await screen.findByRole('banner');
    expect(within(header).queryByText('the navigation')).toBeNull();
    expect(screen.getByRole('navigation').textContent).toBe('the navigation');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readHeaderAndFooterOptions({
        width: 'nonsense',
        navigation: 'nonsense',
        stickyHeader: 'nonsense',
      }),
    ).toEqual({ width: 'wide', navigation: 'beside', stickyHeader: true });
  });
});

describe(HeaderAndFooterSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(HeaderAndFooterSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Keep the header in view'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      stickyHeader: false,
    });
  });
});

describe(HeaderAndFooterSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(HeaderAndFooterSkeleton, {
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
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full()
            ? { header, navigation, main, aside, footer }
            : { main },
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
