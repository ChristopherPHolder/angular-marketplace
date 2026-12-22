/** The ids of the rows that are chosen. */
export type Selection = ReadonlySet<string>;

export const NOTHING_SELECTED: Selection = new Set();

export function selectionState(
  selection: Selection,
  ids: readonly string[],
): 'none' | 'some' | 'all' {
  const chosen = ids.filter((id) => selection.has(id)).length;
  if (chosen === 0) return 'none';
  return chosen === ids.length ? 'all' : 'some';
}

export function toggle(selection: Selection, id: string): Selection {
  return withRows(selection, [id], !selection.has(id));
}

/** Chooses everything on the page, or nothing when everything was chosen. */
export function toggleAll(
  selection: Selection,
  ids: readonly string[],
): Selection {
  return withRows(selection, ids, selectionState(selection, ids) !== 'all');
}

/** Holding shift: every row between the last one and this one gets the same. */
export function toggleRange(
  selection: Selection,
  ids: readonly string[],
  from: string,
  to: string,
): Selection {
  const ends = [ids.indexOf(from), ids.indexOf(to)].sort((a, b) => a - b);
  if (ends[0] < 0) return toggle(selection, to);
  const between = ids.slice(ends[0], ends[1] + 1);
  return withRows(selection, between, !selection.has(to));
}

function withRows(
  selection: Selection,
  ids: readonly string[],
  isChosen: boolean,
): Selection {
  const changed = new Set(selection);
  for (const id of ids) {
    if (isChosen) changed.add(id);
    else changed.delete(id);
  }
  return changed;
}
