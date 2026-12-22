import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { ListAndDetailSettings } from './list-and-detail-settings/list-and-detail-settings';
import { ListAndDetailSkeleton } from './list-and-detail-skeleton/list-and-detail-skeleton';
import { ListAndDetail } from './list-and-detail/list-and-detail';

describe(ListAndDetail, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('toolbar navigation main detail');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('folds the menu', async () => {
    mountPage();
    const button = await screen.findByRole('button', { name: 'Menu' });
    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');
  });

  it('moves on to the detail of what was chosen, and back to the list', async () => {
    mountPage();
    const list = await screen.findByRole('button', { name: 'the main' });
    const host = list.closest('layout-workspace-list-and-detail');

    await userEvent.click(list);
    const back = screen.getByRole('button', { name: 'Back to the list' });
    await expect.poll(() => document.activeElement).toBe(back);
    expect(host?.className).toBe('reading');

    await userEvent.click(back);

    await expect.poll(() => host?.className).toBe('');
  });
});

describe(ListAndDetailSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(ListAndDetailSettings, {
      bindings: [
        inputBinding('options', () => ({
          listWidth: 'nonsense',
          showMenu: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Start with the menu open on large screens',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      listWidth: 'medium',
      showMenu: false,
    });
  });
});

describe(ListAndDetailSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(ListAndDetailSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [ListAndDetail],
  template: `
    <ng-template #toolbar><p>the toolbar</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><button>the main</button></ng-template>
    <ng-template #detail><p>the detail</p></ng-template>
    <layout-workspace-list-and-detail
      [options]="options()"
      [slots]="
        full()
          ? {
              toolbar: { content: toolbar },
              navigation: { content: navigation },
              main: { content: main },
              detail: { content: detail },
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
