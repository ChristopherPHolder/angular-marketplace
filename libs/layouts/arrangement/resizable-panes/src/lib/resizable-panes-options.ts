import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about resizable panes. */
export interface ResizablePanesOptions {
  /** How wide the first pane is to start with, in percent. The others share the rest. */
  readonly first: number;
  /** How narrow a pane can get, in percent. */
  readonly smallest: number;
  /** Give all panes the height of a screen, so each scrolls by itself. */
  readonly sameHeight: boolean;
}

export const RESIZABLE_PANES_DEFAULTS: ResizablePanesOptions = {
  first: 50,
  smallest: 15,
  sameHeight: false,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readResizablePanesOptions(
  options: Options,
): ResizablePanesOptions {
  const defaults = RESIZABLE_PANES_DEFAULTS;
  return {
    first: between(10, options['first'], 90, defaults.first),
    smallest: between(5, options['smallest'], 30, defaults.smallest),
    sameHeight: yesOrNo(options['sameHeight'], defaults.sameHeight),
  };
}

const between = (least: number, value: unknown, most: number, other: number) =>
  Number.isFinite(value)
    ? Math.min(most, Math.max(least, value as number))
    : other;

const yesOrNo = (value: unknown, otherwise: boolean) =>
  typeof value === 'boolean' ? value : otherwise;
