import {
  OF_THE_LISTING,
  Options,
  PageConfiguration,
  Section,
  Slots,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { LayoutKind } from './layout-definition';
import { toWords } from './options/option-fields';

/** What a page needs, in a form that is easy to draw. */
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
  /** Different from every other one on the page, and the same whatever comes before it. */
  readonly name: string;
  /** It comes with the kind of listing the page is about. */
  readonly isOfTheListing?: boolean;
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

/**
 * Leaves out sections and slots with nothing in them.
 *
 * @param added what the kind of listing on the page brings for each slot. It
 *   stands where the market marked the place, or comes last.
 */
export function planPage(
  { template, options = {}, slots }: PageConfiguration,
  added: Slots = {},
): PagePlan {
  const names = new Set([...Object.keys(slots), ...Object.keys(added)]);
  const planned = [...names]
    .map((slot) => {
      const own = (slots[slot] ?? []).map((section, index) =>
        planSection(section, `${slot}-${index}`),
      );
      const others = (added[slot] ?? []).map((section, index) => ({
        ...planSection(section, `${slot}-${OF_THE_LISTING}-${index}`),
        isOfTheListing: true,
      }));
      const marked = own.findIndex(
        ({ arrangement }) => arrangement === OF_THE_LISTING,
      );
      const at = marked < 0 ? own.length : marked;
      const sections = own.toSpliced(at, 0, ...others);
      return [
        slot,
        sections.filter(({ widgets }) => widgets.length > 0),
      ] as const;
    })
    .filter(([, sections]) => sections.length > 0);
  return {
    template: readTemplate(template),
    options,
    slots: Object.fromEntries(planned),
  };
}

/** What a template has no slot for joins `main`. */
export function fitSlots(slots: Slots, known: readonly string[]): Slots {
  const fitting: Record<string, readonly Section[]> = {};
  for (const [name, sections] of Object.entries(slots)) {
    const slot = known.includes(name) ? name : 'main';
    fitting[slot] = [...(fitting[slot] ?? []), ...sections];
  }
  return fitting;
}

function planSection(
  { arrange, options = {}, widgets }: Section,
  name: string,
): SectionPlan {
  return { name, arrangement: arrange, options, widgets };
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
  return toWords(widget.slice(widget.lastIndexOf('/') + 1));
}
