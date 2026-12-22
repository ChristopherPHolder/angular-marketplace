export interface KanbanColumn<T> {
  readonly id: string;
  readonly label: string;
  readonly cards: readonly T[];
}

export interface KanbanPlace {
  /** The `id` of the column. */
  readonly column: string;
  readonly index: number;
}

export function placeOf<T>(
  columns: readonly KanbanColumn<T>[],
  card: T,
): KanbanPlace | undefined {
  const column = columns.find(({ cards }) => cards.includes(card));
  return column && { column: column.id, index: column.cards.indexOf(card) };
}

/** Takes the card out of wherever it is. An index past the end means last. */
export function moveCard<T>(
  columns: readonly KanbanColumn<T>[],
  card: T,
  to: KanbanPlace,
): readonly KanbanColumn<T>[] {
  return columns.map((column) => {
    const cards = column.cards.filter((other) => other !== card);
    if (column.id === to.column) {
      cards.splice(Math.max(0, to.index), 0, card);
    } else if (cards.length === column.cards.length) {
      return column;
    }
    return { ...column, cards };
  });
}
