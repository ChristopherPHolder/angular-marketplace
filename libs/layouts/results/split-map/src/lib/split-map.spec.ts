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
import { SplitMapDesktop } from './split-map-desktop/split-map-desktop';
import { readSplitMapOptions } from './split-map-options';
import { SplitMapPhone } from './split-map-phone/split-map-phone';
import { SplitMapSettings } from './split-map-settings/split-map-settings';
import { SplitMapSkeleton } from './split-map-skeleton/split-map-skeleton';

describe.each([
  ['phone', SplitMapPhone],
  ['desktop', SplitMapDesktop],
])('split-map on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual([
        'the filters',
        'the footer',
        'the main',
        'the map',
        'the summary',
      ]);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('split-map options', () => {
  it('pulls the list up over the map', async () => {
    mountLayout(SplitMapPhone, { sheet: 'half' });
    const up = await screen.findByRole<HTMLButtonElement>('button', {
      name: 'More of the list',
    });
    expect(up.disabled).toBe(false);

    await userEvent.click(up);

    await expect.poll(() => up.disabled).toBe(true);
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readSplitMapOptions({
        mapSide: 'nonsense',
        mapShare: 7000,
        sheet: 'nonsense',
      }),
    ).toEqual({ mapSide: 'end', mapShare: 50, sheet: 'half' });
  });
});

describe(SplitMapSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SplitMapSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Side of the map on large screens'),
      'start',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      mapSide: 'start',
    });
  });
});

describe(SplitMapSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SplitMapSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #filters><p>the filters</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #map><p>the map</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { summary, filters, main, map, footer } : { main },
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
