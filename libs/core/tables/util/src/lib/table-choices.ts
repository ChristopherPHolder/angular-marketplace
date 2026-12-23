import { SettingDocument } from '@marketplace/core/configuration/util';
import { FilterChoices } from './list-filter';
import { ListChange, ListState } from './list-state';
import { TableColumn } from './table-column';

/** A search somebody keeps: words, order and what it is narrowed down to. */
export interface SavedView {
  readonly name: string;
  readonly text: string;
  readonly sort: string;
  readonly filters: FilterChoices;
}

export interface TableChoices {
  /** Keys of columns left out, and their order. */
  readonly hidden: readonly string[];
  readonly order: readonly string[];
  readonly views: readonly SavedView[];
}

const textsIn = (value: unknown): readonly string[] =>
  Array.isArray(value)
    ? value.filter((one): one is string => typeof one === 'string')
    : [];

const filtersIn = (value: unknown): FilterChoices =>
  Object.fromEntries(
    Object.entries((value ?? {}) as Record<string, unknown>).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string',
    ),
  );

export function readTableChoices({
  hidden,
  order,
  views,
}: SettingDocument): TableChoices {
  return {
    hidden: textsIn(hidden),
    order: textsIn(order),
    views: (Array.isArray(views) ? (views as SettingDocument[]) : [])
      .filter((one) => typeof one?.['name'] === 'string')
      .map((one) => ({
        name: String(one['name']),
        text: typeof one['text'] === 'string' ? one['text'] : '',
        sort: typeof one['sort'] === 'string' ? one['sort'] : '',
        filters: filtersIn(one['filters']),
      })),
  };
}

/** Every column in the order somebody has them, also the hidden ones. */
export function orderedColumns<T>(
  columns: readonly TableColumn<T>[],
  { order }: Pick<TableChoices, 'order'>,
): readonly TableColumn<T>[] {
  const rank = ({ key }: TableColumn<T>) => {
    const at = order.indexOf(key);
    return at < 0 ? order.length : at;
  };
  return columns.toSorted((a, b) => rank(a) - rank(b));
}

/** What a table shows. Never nothing: then it is as the page has it. */
export function shownColumns<T>(
  columns: readonly TableColumn<T>[],
  choices: Pick<TableChoices, 'hidden' | 'order'>,
): readonly TableColumn<T>[] {
  const shown = orderedColumns(columns, choices).filter(
    ({ key }) => !choices.hidden.includes(key),
  );
  return shown.length ? shown : columns;
}

/** Everything a list has to change to look as a saved view does. */
export function changeToView(state: ListState, view: SavedView): ListChange {
  const cleared = Object.fromEntries(
    Object.keys(state.filters()).map((name) => [name, undefined]),
  );
  return {
    ...cleared,
    ...view.filters,
    text: view.text,
    sort: view.sort,
    page: 1,
  };
}
