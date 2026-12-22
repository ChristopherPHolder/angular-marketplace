import { Options, Section } from '@marketplace/core/configuration/util';
import { PageStart } from '@marketplace/core/layout/util';

/** A widget by its name within the area, or with what it should say. */
export type Placed = string | readonly [name: string, options: Options];

export interface StoryParts {
  /** What the page opens with: its title and what it is about. */
  readonly opening: Options;
  /** One below the other, each with the whole width. */
  readonly main: readonly Placed[];
  /** In the last part of the page. Without it: where to go from here. */
  readonly end?: readonly Placed[];
}

/**
 * How a page about the company is arranged until a market arranges it: an
 * opening, its parts one below the other, and where to go from there.
 */
export function storyOf({
  opening,
  main,
  end = ['home/ways-on'],
}: StoryParts): PageStart {
  return {
    template: 'story',
    slots: {
      hero: [sectionOf(['home/opening', opening])],
      main: main.map(sectionOf),
      extra: end.map(sectionOf),
    },
  };
}

function sectionOf(placed: Placed): Section {
  const [name, options] = typeof placed === 'string' ? [placed] : placed;
  const widget = `company-site/${name}`;
  return {
    arrange: 'stack',
    widgets: [options ? { widget, options } : { widget }],
  };
}
