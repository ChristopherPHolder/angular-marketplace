import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { TableSettings } from './table-settings/table-settings';
import { TableSkeleton } from './table-skeleton/table-skeleton';
import { Table } from './table/table';

describe(Table, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('summary filters main map footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('puts the filters into a drawer on large screens too', async () => {
    mountPage({ filters: 'drawer' });

    const filters = await screen.findByRole('region', { name: 'Filters' });

    await expect.poll(() => filters.dataset).toHaveProperty('everywhere');
  });

  it('is a table the keyboard can scroll', async () => {
    mountPage();

    const table = await screen.findByRole('region', { name: 'Results' });

    expect(table.tabIndex).toBe(0);
  });
});

describe(TableSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TableSettings, {
      bindings: [
        inputBinding('options', () => ({
          filters: 'nonsense',
          density: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Filters on large screens'),
      'drawer',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      filters: 'drawer',
      density: 'compact',
    });
  });
});

describe(TableSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TableSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Table],
  template: `
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #filters><p>the filters</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #map><p>the map</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-results-table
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
