import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { OnePageSettings } from './one-page-settings/one-page-settings';
import { OnePageSkeleton } from './one-page-skeleton/one-page-skeleton';
import { OnePage } from './one-page/one-page';

describe(OnePage, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('summary progress main trust');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('names the button that shows the order on a phone', async () => {
    mountPage();
    const order = await screen.findByRole('complementary', {
      name: 'Your order',
    });

    const button = screen.getByRole('button', { name: 'Your order' });

    await expect.poll(() => order.id).toBeTruthy();
    expect(button.getAttribute('popovertarget')).toBe(order.id);
  });
});

describe(OnePageSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(OnePageSettings, {
      bindings: [
        inputBinding('options', () => ({
          summarySide: 'nonsense',
          tinted: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Tint the side with the order',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      summarySide: 'end',
      tinted: false,
    });
  });
});

describe(OnePageSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(OnePageSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [OnePage],
  template: `
    <ng-template #progress><p>the progress</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #trust><p>the trust</p></ng-template>
    <layout-checkout-one-page
      [options]="options()"
      [slots]="
        full()
          ? {
              progress: { content: progress },
              main: { content: main },
              summary: { content: summary },
              trust: { content: trust },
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
