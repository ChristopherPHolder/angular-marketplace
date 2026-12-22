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
import { TilesDesktop } from './tiles-desktop/tiles-desktop';
import { readTilesOptions } from './tiles-options';
import { TilesPhone } from './tiles-phone/tiles-phone';
import { TilesSettings } from './tiles-settings/tiles-settings';
import { TilesSkeleton } from './tiles-skeleton/tiles-skeleton';

describe.each([
  ['phone', TilesPhone],
  ['desktop', TilesDesktop],
])('tiles on a %s', (_, layout) => {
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

describe('tiles options', () => {
  it('puts the page above the tiles', async () => {
    const { getSlots } = mountLayout(TilesDesktop, { mainFirst: true });

    await expect.poll(() => getSlots().length).toBe(4);
    const [main, menu] = [
      screen.getByText('the main'),
      screen.getByText('the navigation'),
    ];
    expect(main.compareDocumentPosition(menu)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readTilesOptions({ size: 'nonsense', mainFirst: 'nonsense' }),
    ).toEqual({ size: 'airy', mainFirst: false });
  });
});

describe(TilesSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TilesSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Put the page above the tiles'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      mainFirst: true,
    });
  });
});

describe(TilesSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TilesSkeleton, {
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
