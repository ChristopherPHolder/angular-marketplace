import { ListState } from './list-state';
import { changeToView, readTableChoices, shownColumns } from './table-choices';
import { TableColumn } from './table-column';

const column = (key: string): TableColumn<object> => ({
  key,
  label: key,
  value: () => key,
});
const COLUMNS = ['name', 'date', 'price'].map(column);
const keys = (columns: readonly TableColumn<object>[]) =>
  columns.map(({ key }) => key);

describe(shownColumns, () => {
  it('leaves out and reorders, and puts unknown ones last', () => {
    const choices = { hidden: ['date'], order: ['price', 'gone'] };

    expect(keys(shownColumns(COLUMNS, choices))).toEqual(['price', 'name']);
  });

  it('never leaves a table without columns', () => {
    const choices = { hidden: ['name', 'date', 'price'], order: [] };

    expect(shownColumns(COLUMNS, choices)).toBe(COLUMNS);
  });
});

describe(changeToView, () => {
  it('drops the filters the view doesn’t have', () => {
    const state = {
      filters: () => ({ status: 'open' }),
    } as unknown as ListState;
    const view = readTableChoices({
      views: [{ name: 'A', sort: '-price', filters: { kind: 'x' } }],
    }).views[0];

    expect(changeToView(state, view)).toEqual({
      status: undefined,
      kind: 'x',
      text: '',
      sort: '-price',
      page: 1,
    });
  });
});
