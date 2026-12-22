import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { FiltersOnTopSettings } from './filters-on-top-settings/filters-on-top-settings';
import { FiltersOnTopSkeleton } from './filters-on-top-skeleton/filters-on-top-skeleton';
import { FiltersOnTop } from './filters-on-top/filters-on-top';

describe(FiltersOnTop, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('summary map filters main footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('opens the map above the list', async () => {
    mountPage();
    const button = await screen.findByRole('button', { name: 'Show the map' });
    expect(screen.queryByRole('region', { name: 'Map' })).toBeNull();

    await userEvent.click(button);

    expect(
      (await screen.findByRole('region', { name: 'Map' })).textContent,
    ).toBe('the map');
    expect(button.getAttribute('aria-expanded')).toBe('true');
  });
});

describe(FiltersOnTopSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(FiltersOnTopSettings, {
      bindings: [
        inputBinding('options', () => ({
          startWith: 'nonsense',
          stickyFilters: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Keep the filters in view' }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      startWith: 'list',
      stickyFilters: false,
    });
  });
});

describe(FiltersOnTopSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(FiltersOnTopSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [FiltersOnTop],
  template: `
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #filters><p>the filters</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #map><p>the map</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-results-filters-on-top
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
