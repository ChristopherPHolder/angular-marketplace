import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { SingleProductSettings } from './single-product-settings/single-product-settings';
import { SingleProductSkeleton } from './single-product-skeleton/single-product-skeleton';
import { SingleProduct } from './single-product/single-product';

describe(SingleProduct, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('hero main extra footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('unfolds the details from the start', async () => {
    mountPage({ details: 'open' });

    const details = await screen.findByRole<HTMLDetailsElement>('group');

    await expect.poll(() => details.open).toBe(true);
  });
});

describe(SingleProductSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SingleProductSettings, {
      bindings: [
        inputBinding('options', () => ({
          details: 'nonsense',
          productSide: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Details'),
      'open',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      details: 'open',
      productSide: 'start',
    });
  });
});

describe(SingleProductSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SingleProductSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [SingleProduct],
  template: `
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-landing-single-product
      [options]="options()"
      [slots]="
        full()
          ? {
              hero: { content: hero },
              main: { content: main },
              extra: { content: extra },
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
