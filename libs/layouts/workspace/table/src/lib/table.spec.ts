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

    await expect.poll(readSlots).toBe('navigation toolbar main detail');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('folds the details', async () => {
    mountPage();
    const details = await screen.findByRole<HTMLDetailsElement>('group');
    await expect.poll(() => details.open).toBe(true);

    await userEvent.click(screen.getByText('Details'));

    expect(details.open).toBe(false);
  });
});

describe(TableSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TableSettings, {
      bindings: [
        inputBinding('options', () => ({
          density: 'nonsense',
          detailOpen: 'nonsense',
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
      density: 'compact',
      detailOpen: false,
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
    <ng-template #toolbar><p>the toolbar</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #detail><p>the detail</p></ng-template>
    <layout-workspace-table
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
