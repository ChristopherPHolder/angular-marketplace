import {
  Options,
  PageConfiguration,
  Screen,
  WidgetPlacement,
  forScreen,
} from '@marketplace/core/configuration/util';
import { LayoutKind } from './layout-definition';

/** A page the way one screen shows it. */
export interface PagePlan {
  readonly template: TemplateName;
  readonly options: Options;
  /** Only slots with something in them. */
  readonly slots: Readonly<Record<string, readonly SectionPlan[]>>;
}

export interface SectionPlan {
  readonly arrangement: string;
  readonly options: Options;
  readonly widgets: readonly WidgetPlacement[];
}

export interface TemplateName {
  /** Where to look, in this order. */
  readonly kinds: readonly LayoutKind[];
  readonly name: string;
}

const PAGE_KINDS: readonly LayoutKind[] = [
  'landing',
  'results',
  'details',
  'checkout',
  'workspace',
  'personal',
];

/** Leaves out what belongs on the other screen, and sections that end up empty. */
export function planPage(
  { template, options = {}, slots }: PageConfiguration,
  screen: Screen,
): PagePlan {
  const planned = Object.entries(slots)
    .map(([slot, sections]) => {
      const visible = sections
        .map(({ arrange, options = {}, widgets }) => ({
          arrangement: forScreen(arrange, screen),
          options,
          widgets: widgets.filter(({ only }) => !only || only === screen),
        }))
        .filter(({ widgets }) => widgets.length > 0);
      return [slot, visible] as const;
    })
    .filter(([, sections]) => sections.length > 0);
  return {
    template: readTemplate(forScreen(template, screen)),
    options,
    slots: Object.fromEntries(planned),
  };
}

/**
 * Most names exist once: `sticky-summary`. A few exist for several kinds of
 * page, and then the configuration says which one it means: `personal/tabs`.
 */
export function readTemplate(template: string): TemplateName {
  const [kind, name] = template.split('/');
  return name
    ? { kinds: PAGE_KINDS.filter((known) => known === kind), name }
    : { kinds: PAGE_KINDS, name: template };
}

/** `Key facts` for `listing/details/key-facts`, when the market gave no label. */
export function labelOf({ label, widget }: WidgetPlacement): string {
  if (label) return label;
  const words = widget.slice(widget.lastIndexOf('/') + 1).replaceAll('-', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}
