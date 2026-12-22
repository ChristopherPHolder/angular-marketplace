import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { ShopWindowDesktop } from './shop-window-desktop/shop-window-desktop';
import { readShopWindowOptions } from './shop-window-options';
import { ShopWindowPhone } from './shop-window-phone/shop-window-phone';
import { ShopWindowSettings } from './shop-window-settings/shop-window-settings';
import { ShopWindowSkeleton } from './shop-window-skeleton/shop-window-skeleton';

describe.each([
  ['phone', ShopWindowPhone],
  ['desktop', ShopWindowDesktop],
])('shop-window on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the extra', 'the footer', 'the hero', 'the main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('shop-window options', () => {
  it('moves the extra part beside the shop', async () => {
    mountLayout(ShopWindowDesktop, { extra: 'beside' });

    expect((await screen.findByRole('complementary')).textContent).toBe(
      'the extra',
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readShopWindowOptions({ heroHeight: 'nonsense', extra: 'nonsense' }),
    ).toEqual({ heroHeight: 'tall', extra: 'below' });
  });
});

describe(ShopWindowSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(ShopWindowSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Height of the window'),
      'medium',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      heroHeight: 'medium',
    });
  });
});

describe(ShopWindowSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(ShopWindowSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { hero, main, extra, footer } : { main },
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
