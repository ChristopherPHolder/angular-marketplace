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
import { TableDesktop } from './table-desktop/table-desktop';
import { readTableOptions } from './table-options';
import { TablePhone } from './table-phone/table-phone';
import { TableSettings } from './table-settings/table-settings';
import { TableSkeleton } from './table-skeleton/table-skeleton';

describe.each([
  ['phone', TablePhone],
  ['desktop', TableDesktop],
])('table on a %s', (_, layout) => {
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

describe('table options', () => {
  it('closes the details', async () => {
    mountLayout(TableDesktop, { detailOpen: true });
    const button = await screen.findByRole('button', {
      name: 'Close the details',
    });

    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readTableOptions({ density: 'nonsense', detailOpen: 'nonsense' }),
    ).toEqual({ density: 'compact', detailOpen: true });
  });
});

describe(TableSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TableSettings, {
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
      detailOpen: false,
    });
  });
});

describe(TableSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TableSkeleton, {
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
