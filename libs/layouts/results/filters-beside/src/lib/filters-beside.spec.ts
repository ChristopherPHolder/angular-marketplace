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
import { FiltersBesideDesktop } from './filters-beside-desktop/filters-beside-desktop';
import { readFiltersBesideOptions } from './filters-beside-options';
import { FiltersBesidePhone } from './filters-beside-phone/filters-beside-phone';
import { FiltersBesideSettings } from './filters-beside-settings/filters-beside-settings';
import { FiltersBesideSkeleton } from './filters-beside-skeleton/filters-beside-skeleton';

describe.each([
  ['phone', FiltersBesidePhone],
  ['desktop', FiltersBesideDesktop],
])('filters-beside on a %s', (_, layout) => {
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

describe('filters-beside options', () => {
  it('starts with the filters folded away', async () => {
    mountLayout(FiltersBesideDesktop, { filtersOpen: false });
    const button = await screen.findByRole('button', { name: 'Show filters' });
    expect(screen.queryByRole('complementary')).toBeNull();

    await userEvent.click(button);

    expect((await screen.findByRole('complementary')).textContent).toBe(
      'the filters',
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readFiltersBesideOptions({ side: 'nonsense', filtersOpen: 'nonsense' }),
    ).toEqual({ side: 'start', filtersOpen: true });
  });
});

describe(FiltersBesideSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(FiltersBesideSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Start with the filters open'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      filtersOpen: false,
    });
  });
});

describe(FiltersBesideSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(FiltersBesideSkeleton, {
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
