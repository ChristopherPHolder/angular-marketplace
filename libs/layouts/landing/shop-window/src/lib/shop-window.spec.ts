import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { ShopWindowSettings } from './shop-window-settings/shop-window-settings';
import { ShopWindowSkeleton } from './shop-window-skeleton/shop-window-skeleton';
import { ShopWindow } from './shop-window/shop-window';

describe(ShopWindow, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('hero main extra footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('keeps the height and the place a market chose', async () => {
    mountPage({ heroHeight: 'full', extra: 'beside' });

    const host = (await screen.findByText('the hero')).closest<HTMLElement>(
      'layout-landing-shop-window',
    );

    await expect
      .poll(() => host?.dataset)
      .toMatchObject({ heroHeight: 'full', extra: 'beside' });
  });
});

describe(ShopWindowSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(ShopWindowSettings, {
      bindings: [
        inputBinding('options', () => ({
          heroHeight: 'nonsense',
          extra: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Height of the window'),
      'medium',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      heroHeight: 'medium',
      extra: 'below',
    });
  });
});

describe(ShopWindowSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(ShopWindowSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [ShopWindow],
  template: `
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-landing-shop-window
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
