import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { BoardSettings } from './board-settings/board-settings';
import { BoardSkeleton } from './board-skeleton/board-skeleton';
import { Board } from './board/board';

describe(Board, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('toolbar navigation main detail');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('opens the details', async () => {
    mountPage();
    const button = await screen.findByRole('button', { name: 'Details' });
    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');

    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('the detail').closest('[inert]')).toBeNull();
  });
});

describe(BoardSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(BoardSettings, {
      bindings: [
        inputBinding('options', () => ({
          detailOpen: 'nonsense',
          arrows: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Start with the details open',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      detailOpen: true,
      arrows: true,
    });
  });
});

describe(BoardSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(BoardSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Board],
  template: `
    <ng-template #toolbar><p>the toolbar</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #detail><p>the detail</p></ng-template>
    <layout-workspace-board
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
