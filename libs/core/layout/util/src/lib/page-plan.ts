import {
  Condition,
  OF_THE_LISTING,
  Options,
  PageConfiguration,
  Section,
  SectionLook,
  Slots,
  WidgetPlacement,
  toWords,
} from '@marketplace/core/configuration/util';
import { LayoutKind } from './layout-definition';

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
  readonly widgets: readonly PlannedWidget[];
  /** Those inside of it. */
  readonly sections: readonly SectionPlan[];
  readonly label?: string;
  readonly look?: SectionLook;
  readonly onPhone?: 'first' | 'last';
  /** Different from every other one on the page, and the same whatever comes before it. */
  readonly name: string;
  /** It comes with the kind of listing the page is about. */
  readonly isOfTheListing?: boolean;
}

export interface PlannedWidget {
  /** Different from every other one on the page, whatever else is there. */
  readonly id: string;
  readonly placement: WidgetPlacement;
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
 * @param holds whether something is for whoever looks. Without it, all of it is.
 */
export function planPage(
  { template, options = {}, slots }: PageConfiguration,
  added: Slots = {},
  holds: (when: Condition | undefined) => boolean = () => true,
): PagePlan {
  const names = new Set([...Object.keys(slots), ...Object.keys(added)]);
  const planned = [...names]
    .map((slot) => {
      const own = (slots[slot] ?? []).map((section, index) =>
        planSection(section, `${slot}-${index}`, holds),
      );
      const others = (added[slot] ?? []).map((section, index) => ({
        ...planSection(section, `${slot}-${OF_THE_LISTING}-${index}`, holds),
        isOfTheListing: true,
      }));
      const marked = own.findIndex(
        ({ arrangement }) => arrangement === OF_THE_LISTING,
      );
      const at = marked < 0 ? own.length : marked;
      const sections = own.toSpliced(at, 0, ...others);
      return [slot, sections.filter(hasContent)] as const;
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
  {
    arrange,
    options = {},
    widgets,
    sections = [],
    label,
    look,
    onPhone,
    when,
  }: Section,
  name: string,
  holds: (when: Condition | undefined) => boolean,
): SectionPlan {
  const isThere = holds(when);
  return {
    name,
    arrangement: arrange,
    options,
    label,
    look,
    onPhone,
    // Counted before anything is left out, so the names stay the same.
    widgets: widgets
      .map((placement, index) => ({ id: `${name}-${index}`, placement }))
      .filter(({ placement }) => isThere && holds(placement.when)),
    sections: sections
      .map((one, index) => planSection(one, `${name}-s${index}`, holds))
      .filter((one) => isThere && hasContent(one)),
  };
}

export const hasContent = ({ widgets, sections }: SectionPlan) =>
  widgets.length + sections.length > 0;

/** Every widget of a section, with those further inside. */
export function widgetsOf(section: SectionPlan): readonly WidgetPlacement[] {
  return [
    ...section.widgets.map(({ placement }) => placement),
    ...section.sections.flatMap(widgetsOf),
  ];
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
