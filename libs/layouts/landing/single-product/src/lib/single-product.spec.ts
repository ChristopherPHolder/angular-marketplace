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
import { SingleProductDesktop } from './single-product-desktop/single-product-desktop';
import { readSingleProductOptions } from './single-product-options';
import { SingleProductPhone } from './single-product-phone/single-product-phone';
import { SingleProductSettings } from './single-product-settings/single-product-settings';
import { SingleProductSkeleton } from './single-product-skeleton/single-product-skeleton';

describe.each([
  ['phone', SingleProductPhone],
  ['desktop', SingleProductDesktop],
])('single-product on a %s', (_, layout) => {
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

describe('single-product options', () => {
  it('unfolds the details from the start', async () => {
    mountLayout(SingleProductPhone, { details: 'open' });

    expect((await screen.findByRole<HTMLDetailsElement>('group')).open).toBe(
      true,
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readSingleProductOptions({
        details: 'nonsense',
        productSide: 'nonsense',
      }),
    ).toEqual({ details: 'closed', productSide: 'start' });
  });
});

describe(SingleProductSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SingleProductSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Details on phones'),
      'open',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      details: 'open',
    });
  });
});

describe(SingleProductSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SingleProductSkeleton, {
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
