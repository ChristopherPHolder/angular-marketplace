/** One line in the studio. */
export interface RollbackReadyThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface RollbackReadyOptions {
  readonly title: string;
  readonly rows: readonly RollbackReadyThing[];
}

export const ROLLBACK_READY_DEFAULTS: RollbackReadyOptions = {
  title: 'Before a price change',
  rows: [
    {
      name: 'Export the old prices',
      text: 'Keep the file with the task',
    },
    {
      name: 'Choose a day',
      text: 'Not before a holiday',
    },
    {
      name: 'Tell account managers',
      text: 'With the list of accounts',
    },
  ],
};

/** Fills the gaps. */
export function readRollbackReadyOptions(
  options: Partial<RollbackReadyOptions> = {},
): RollbackReadyOptions {
  return { ...ROLLBACK_READY_DEFAULTS, ...options };
}
