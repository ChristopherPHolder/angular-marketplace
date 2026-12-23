import {
  Condition,
  Section,
  Slots,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';

/** Deeper than anybody can follow on a screen, and a limit for what never ends. */
const DEEPEST = 4;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isYesNo = (value: unknown) => typeof value === 'boolean';
const isText = (value: unknown) => typeof value === 'string';
const isMoment = (value: unknown) =>
  isText(value) && !Number.isNaN(Date.parse(String(value)));
const isNames = (value: unknown) => Array.isArray(value) && value.every(isText);

const CONDITIONS: Record<keyof Condition, (value: unknown) => boolean> = {
  signedIn: isYesNo,
  company: isYesNo,
  permission: isText,
  audiences: isNames,
  listingTypes: isNames,
  experiment: (value) =>
    isObject(value) &&
    isText(value['name']) &&
    ['a', 'b'].includes(String(value['group'])),
  from: isMoment,
  until: isMoment,
};

/** Leaves out what can't be drawn, and keeps everything around it. */
export function readSlots(slots: unknown): Slots {
  if (!isObject(slots)) return {};
  return Object.fromEntries(
    Object.entries(slots).flatMap(([name, sections]) =>
      Array.isArray(sections) ? [[name, readSections(sections, 1)]] : [],
    ),
  );
}

function readSections(sections: readonly unknown[], depth: number): Section[] {
  if (depth > DEEPEST) return [];
  return sections.flatMap((section) => {
    if (!isObject(section) || !isText(section['arrange'])) return [];
    if (!isForSomebody(section)) return [];
    const { widgets, sections: inside, ...rest } = section;
    return [
      {
        ...rest,
        widgets: asList(widgets).flatMap((one) => readPlacement(one, 1)),
        ...(Array.isArray(inside) && {
          sections: readSections(inside, depth + 1),
        }),
      } as unknown as Section,
    ];
  });
}

function readPlacement(placement: unknown, depth: number): WidgetPlacement[] {
  if (depth > DEEPEST) return [];
  if (!isObject(placement) || !isText(placement['widget'])) return [];
  if (!isForSomebody(placement)) return [];
  const { fallback, ...rest } = placement;
  const [instead] = readPlacement(fallback, depth + 1);
  return [
    { ...rest, ...(instead && { fallback: instead }) } as WidgetPlacement & {
      widget: string;
    },
  ];
}

/**
 * Something for a few people must not be there for all of them, because its
 * condition has a mistake or is newer than this app.
 */
function isForSomebody({ when }: Record<string, unknown>): boolean {
  if (when === undefined) return true;
  return (
    isObject(when) &&
    Object.entries(when).every(([name, value]) =>
      Object.hasOwn(CONDITIONS, name)
        ? CONDITIONS[name as keyof Condition](value)
        : false,
    )
  );
}

const asList = (value: unknown): readonly unknown[] =>
  Array.isArray(value) ? value : [];
