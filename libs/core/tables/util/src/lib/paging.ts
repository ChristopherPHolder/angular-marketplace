import { ListRequest, Page } from '@marketplace/core/api/util';

export interface TablePage {
  /** Starts at 1, and never leads past the last page. */
  readonly page: number;
  readonly pages: number;
  /** The first and last row on it, counted from 1: "21 to 40 of 95". */
  readonly first: number;
  readonly last: number;
  readonly total: number;
}

export function pageAt(page: number, size: number, total: number): TablePage {
  const pages = Math.max(1, Math.ceil(total / size));
  const current = Math.min(Math.max(1, page), pages);
  const last = Math.min(total, current * size);
  return {
    page: current,
    pages,
    first: total ? (current - 1) * size + 1 : 0,
    last,
    total,
  };
}

/** One page of rows that are all here already, as a backend would send it. */
export function pageOf<T>(
  rows: readonly T[],
  { page = 1, pageSize = 20 }: ListRequest,
): Page<T> {
  const { page: current, total } = pageAt(page, pageSize, rows.length);
  const from = (current - 1) * pageSize;
  return {
    items: rows.slice(from, from + pageSize),
    total,
    page: current,
    pageSize,
  };
}
