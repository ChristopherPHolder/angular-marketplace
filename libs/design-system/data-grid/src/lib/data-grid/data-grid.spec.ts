import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DataGrid, GridSort } from './data-grid';
import { GridChange, GridColumn } from './grid-column';

interface Item {
  readonly id: string;
  readonly name: string;
  readonly price: number | null;
  readonly state: string;
  readonly featured: boolean;
}

describe(DataGrid, () => {
  it('goes from cell to cell, and up to the headers', async () => {
    await mountStock();
    cell('Kayak').focus();

    await userEvent.keyboard('{ArrowRight}{ArrowDown}');
    await expect.poll(focused).toBe('120');
    await userEvent.keyboard('{Control>}{Home}{/Control}{ArrowUp}');

    await expect.poll(focused).toBe('Name');
  });

  it('writes in a cell and goes on below', async () => {
    const { page } = await mountStock();
    cell('Kayak').focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect.poll(focused).toBe('290');

    await userEvent.keyboard('3');
    await userEvent.keyboard('15,50{Enter}');

    expect(page.items()[0].price).toBe(315.5);
    await expect.poll(focused).toBe('120');
  });

  it('leaves a cell as it was after Escape, or for words it can’t read', async () => {
    const { page } = await mountStock();
    cell('290').focus();
    fireEvent.mouseDown(cell('290'));

    await userEvent.keyboard('7{Escape}');
    await expect.poll(focused).toBe('290');
    await userEvent.keyboard('many{Enter}');

    expect(page.items()[0].price).toBe(290);
    expect(page.refused).toEqual([{ text: 'many', column: 'price' }]);
  });

  it('ticks and chooses', async () => {
    const { page } = await mountStock();
    fireEvent.mouseDown(cell('Live'));
    cell('Live').focus();

    await userEvent.keyboard('{Enter}');
    await userEvent.selectOptions(await screen.findByRole('combobox'), 'sold');
    expect(page.items()[0].state).toBe('sold');

    await userEvent.click(screen.getAllByRole('checkbox')[1]);
    expect(page.items()[1].featured).toBe(true);
  });

  it('empties everything that is chosen at once', async () => {
    const { page } = await mountStock();
    fireEvent.mouseDown(cell('290'));
    cell('290').focus();

    await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}{Delete}');

    expect(page.items().map(({ price }) => price)).toEqual([null, null]);
    expect(page.changes).toHaveLength(1);
  });

  it('takes over what was copied from a spreadsheet', async () => {
    const { page } = await mountStock();
    fireEvent.mouseDown(cell('Kayak'));

    fireEvent.paste(cell('Kayak'), {
      clipboardData: { getData: () => 'Canoe\t410\tSold\nLamp\t\tlive\n' },
    });

    expect(page.items()).toMatchObject([
      { name: 'Canoe', price: 410, state: 'sold' },
      { name: 'Lamp', price: null, state: 'live' },
    ]);
  });

  it('sorts and widens a column with the keyboard', async () => {
    const { page } = await mountStock();
    cell('Kayak').focus();

    await userEvent.keyboard('{ArrowUp}{Enter}{Alt>}{ArrowRight}{/Alt}');

    expect(page.sort()).toEqual({ column: 'name', direction: 'ascending' });
    expect(page.widths()).toEqual({ name: 176 });
  });

  it('says what is wrong with a cell', async () => {
    await mountStock();

    const price = cell('120');

    expect(price.getAttribute('aria-invalid')).toBe('true');
    expect(within(price).getByText('Lower than what it cost')).toBeTruthy();
  });
});

const cell = (text: string) => {
  const found = screen.getByText(text).closest<HTMLElement>('.cell');
  if (!found) throw new Error(`No cell says ${text}`);
  return found;
};
const focused = () =>
  document.activeElement?.querySelector('.text')?.textContent?.trim();

async function mountStock() {
  const { componentInstance: page } = TestBed.createComponent(Stock);
  await screen.findByText('Kayak');
  return { page };
}

@Component({
  imports: [DataGrid],
  template: `<ds-data-grid
    label="Stock"
    emptyText="Nothing yet"
    [columns]="columns"
    [rows]="items()"
    [rowId]="rowId"
    [problemOf]="problemOf"
    [(sort)]="sort"
    [(widths)]="widths"
    (changed)="change($event)"
    (refused)="refused.push($event)"
  />`,
})
class Stock {
  readonly columns: readonly GridColumn[] = [
    { name: 'name', label: 'Name', sortable: true },
    { name: 'price', label: 'Price', type: 'number' },
    {
      name: 'state',
      label: 'State',
      type: 'choice',
      options: [
        { value: 'live', label: 'Live' },
        { value: 'sold', label: 'Sold' },
      ],
    },
    { name: 'featured', label: 'Featured', type: 'yes-no' },
  ];
  readonly items = signal<readonly Item[]>([
    { id: '1', name: 'Kayak', price: 290, state: 'live', featured: true },
    { id: '2', name: 'Tent', price: 120, state: 'sold', featured: false },
  ]);
  readonly sort = signal<GridSort | undefined>(undefined);
  readonly widths = signal<Readonly<Record<string, number>>>({});
  readonly changes: (readonly GridChange<Item>[])[] = [];
  readonly refused: unknown[] = [];
  readonly rowId = ({ id }: Item) => id;
  readonly problemOf = ({ id }: Item, { name }: GridColumn) =>
    id === '2' && name === 'price' ? 'Lower than what it cost' : undefined;

  protected change(changes: readonly GridChange<Item>[]): void {
    this.changes.push(changes);
    this.items.update((items) =>
      items.map((item) =>
        changes
          .filter(({ row }) => row.id === item.id)
          .reduce(
            (next, { column, value }) => ({ ...next, [column]: value }),
            item,
          ),
      ),
    );
  }
}
