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
import { BoardDesktop } from './board-desktop/board-desktop';
import { readBoardOptions } from './board-options';
import { BoardPhone } from './board-phone/board-phone';
import { BoardSettings } from './board-settings/board-settings';
import { BoardSkeleton } from './board-skeleton/board-skeleton';

describe.each([
  ['phone', BoardPhone],
  ['desktop', BoardDesktop],
])('board on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the detail', 'the main', 'the navigation', 'the toolbar']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('board options', () => {
  it('opens the details', async () => {
    mountLayout(BoardDesktop);
    const button = await screen.findByRole('button', {
      name: 'Open the details',
    });
    expect(screen.queryByRole('complementary')).toBeNull();

    await userEvent.click(button);

    expect((await screen.findByRole('complementary')).textContent).toBe(
      'the detail',
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readBoardOptions({ detailOpen: 'nonsense', arrows: 'nonsense' }),
    ).toEqual({ detailOpen: false, arrows: true });
  });
});

describe(BoardSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(BoardSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Start with the details open'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      detailOpen: true,
    });
  });
});

describe(BoardSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(BoardSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #toolbar><p>the toolbar</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #detail><p>the detail</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { toolbar, navigation, main, detail } : { main },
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
