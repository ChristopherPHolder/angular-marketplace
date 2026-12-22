/** One thing to have, to know or to do. */
export interface Task {
  readonly name: string;
  readonly isDone: boolean;
  /** Written by the person, not by the seller. */
  readonly isOwn?: boolean;
}

/** What somebody prepares for one listing. */
export interface Checklist {
  readonly listingId: string;
  /** What the listing was called then, so the list makes sense without it. */
  readonly title: string;
  readonly tasks: readonly Task[];
}

/** What the seller asks now, with what was done already, and what somebody added. */
export function mergeTasks(
  asked: readonly string[],
  kept: readonly Task[],
): readonly Task[] {
  const isDone = (name: string) =>
    kept.some((task) => task.name === name && task.isDone);
  return [
    ...asked.map((name) => ({ name, isDone: isDone(name) })),
    ...kept.filter(({ name, isOwn }) => isOwn && !asked.includes(name)),
  ];
}

/** Leaves out whatever isn't a checklist, such as one of an older version. */
export function readChecklists(stored: unknown): readonly Checklist[] {
  return listIn(stored).flatMap((one) => {
    const { listingId, title, tasks } = one;
    if (typeof listingId !== 'string' || typeof title !== 'string') return [];
    return {
      listingId,
      title,
      tasks: listIn(tasks).flatMap(({ name, isDone, isOwn }): Task[] =>
        typeof name === 'string'
          ? [
              {
                name,
                isDone: isDone === true,
                ...(isOwn === true ? { isOwn } : {}),
              },
            ]
          : [],
      ),
    };
  });
}

const listIn = (value: unknown): readonly Record<string, unknown>[] =>
  Array.isArray(value)
    ? value.filter((one) => typeof one === 'object' && one !== null)
    : [];
