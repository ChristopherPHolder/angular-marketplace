import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about resizable panes. */
export interface ResizablePanesOptions {
  /** The widths a desktop starts with, in percent. What is missing shares the rest. */
  readonly sizes: readonly number[];
  /** How narrow a pane can get, in percent. */
  readonly smallest: number;
  /** How high the panes are on a desktop. When it is fixed, each scrolls by itself. */
  readonly height: 'content' | 'medium' | 'screen';
}

export const RESIZABLE_PANES_DEFAULTS: ResizablePanesOptions = {
  sizes: [],
  smallest: 15,
  height: 'content',
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readResizablePanesOptions(
  options: Options,
): ResizablePanesOptions {
  const defaults = RESIZABLE_PANES_DEFAULTS;
  return {
    sizes: readSizes(options['sizes']),
    smallest: whole(options['smallest'], 5, 30, defaults.smallest),
    height: oneOf(
      options['height'],
      ['content', 'medium', 'screen'],
      defaults.height,
    ),
  };
}

function readSizes(value: unknown): readonly number[] {
  return Array.isArray(value)
    ? value.filter(
        (size): size is number =>
          typeof size === 'number' && size > 0 && size < 100,
      )
    : [];
}

function whole(
  value: unknown,
  least: number,
  most: number,
  otherwise: number,
): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(most, Math.max(least, Math.round(value)))
    : otherwise;
}

function oneOf<T extends string>(
  value: unknown,
  choices: readonly T[],
  otherwise: T,
): T {
  return choices.find((choice) => choice === value) ?? otherwise;
}
