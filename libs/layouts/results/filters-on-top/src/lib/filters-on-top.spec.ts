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
import { FiltersOnTopDesktop } from './filters-on-top-desktop/filters-on-top-desktop';
import { readFiltersOnTopOptions } from './filters-on-top-options';
import { FiltersOnTopPhone } from './filters-on-top-phone/filters-on-top-phone';
import { FiltersOnTopSettings } from './filters-on-top-settings/filters-on-top-settings';
import { FiltersOnTopSkeleton } from './filters-on-top-skeleton/filters-on-top-skeleton';

describe.each([
  ['phone', FiltersOnTopPhone],
  ['desktop', FiltersOnTopDesktop],
])('filters-on-top on a %s', (_, layout) => {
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

describe('filters-on-top options', () => {
  it('switches from the map to the list', async () => {
    mountLayout(FiltersOnTopPhone, { startWith: 'map' });
    const list = await screen.findByRole('button', { name: 'List' });
    expect(list.getAttribute('aria-pressed')).toBe('false');

    await userEvent.click(list);

    await expect.poll(() => list.getAttribute('aria-pressed')).toBe('true');
    expect(
      screen.getByRole('button', { name: 'Map' }).getAttribute('aria-pressed'),
    ).toBe('false');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readFiltersOnTopOptions({
        startWith: 'nonsense',
        stickyFilters: 'nonsense',
      }),
    ).toEqual({ startWith: 'list', stickyFilters: true });
  });
});

describe(FiltersOnTopSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(FiltersOnTopSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Keep the filters in view'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      stickyFilters: false,
    });
  });
});

describe(FiltersOnTopSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(FiltersOnTopSkeleton, {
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
