import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { FiltersBesideSettings } from './filters-beside-settings/filters-beside-settings';
import { FiltersBesideSkeleton } from './filters-beside-skeleton/filters-beside-skeleton';
import { FiltersBeside } from './filters-beside/filters-beside';

describe(FiltersBeside, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('summary filters map main footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('starts with the filters folded away', async () => {
    mountPage({ filtersOpen: false });
    const button = await screen.findByRole('button', { name: 'Show filters' });
    expect(button.getAttribute('aria-expanded')).toBe('false');

    await userEvent.click(button);

    await expect.poll(() => button.textContent?.trim()).toBe('Hide filters');
  });
});

describe(FiltersBesideSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(FiltersBesideSettings, {
      bindings: [
        inputBinding('options', () => ({
          side: 'nonsense',
          filtersOpen: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Start with the filters open on large screens',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      side: 'start',
      filtersOpen: false,
    });
  });
});

describe(FiltersBesideSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(FiltersBesideSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [FiltersBeside],
  template: `
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #filters><p>the filters</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #map><p>the map</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-results-filters-beside
      [options]="options()"
      [slots]="
        full()
          ? {
              summary: { content: summary },
              filters: { content: filters },
              main: { content: main },
              map: { content: map },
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
