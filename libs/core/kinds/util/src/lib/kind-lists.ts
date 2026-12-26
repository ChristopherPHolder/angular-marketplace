import { Kind, KindField, Thing } from './kind';
import {
  choiceFields,
  fieldNamed,
  isKnown,
  isSortable,
  statusField,
  valueOf,
} from './kind-fields';

/** One way to sort a list. */
export interface KindOrder {
  /** `-placedAt` has the newest first. */
  readonly value: string;
  readonly label: string;
}

const MOST_ORDERS = 5;

/** The usual order first, and what else a list can be sorted by. */
export function ordersOf(kind: Kind): readonly KindOrder[] {
  const usual = fieldNamed(kind, kind.sort.replace('-', ''));
  const orders: KindOrder[] = [];
  const offer = (field: KindField, isDown: boolean) => {
    const label = orderLabel(field, isDown);
    if (orders.some((one) => one.label === label)) return;
    orders.push({ value: `${isDown ? '-' : ''}${field.name}`, label });
  };
  if (usual) {
    const isDown = kind.sort.startsWith('-');
    offer(usual, isDown);
    if (usual.kind !== 'text') offer(usual, !isDown);
  }
  for (const field of kind.fields) {
    if (orders.length >= MOST_ORDERS) break;
    if (field === usual || field.optional || field.name === 'position')
      continue;
    if (isSortable(field)) offer(field, field.kind !== 'money');
  }
  return orders;
}

function orderLabel({ kind, label }: KindField, isDown: boolean): string {
  switch (kind) {
    case 'date':
      return isDown ? 'Newest first' : 'Oldest first';
    case 'money':
      return isDown ? 'Most expensive first' : 'Cheapest first';
    case 'text':
      return isDown ? 'From Z to A' : 'From A to Z';
    default:
      return `${label}: ${isDown ? 'highest' : 'lowest'} first`;
  }
}

/** What nobody narrows a list down by. */
const SELDOM = ['per'];

/** What a list can be narrowed down by, besides words. */
export function filtersOf(
  kind: Kind,
  always: Readonly<Record<string, string>> = {},
): readonly KindField[] {
  const status = statusField(kind);
  const choices = choiceFields(kind).filter(
    ({ name }) => !(name in always) && !SELDOM.includes(name),
  );
  return [
    ...(status && !always['status'] ? [status] : []),
    ...choices.slice(0, 2),
  ];
}

/** Who looks at a page about one. */
export interface FactsFor {
  /** People who work with it read everything. */
  readonly isStaff?: boolean;
  /** One of somebody's own. */
  readonly isMine?: boolean;
  /** The heading says what matters most. */
  readonly hasHighlight?: boolean;
  /** A history on the page has the dates. */
  readonly hasDates?: boolean;
}

const IN_FULL = ['long-text', 'picture', 'pictures', 'items', 'attributes'];
const UNREADABLE = ['format', 'record', 'coordinates', 'reference'];

/** What a page about one lists: a name and a value each. */
export function listedFacts(
  kind: Kind,
  one: Thing,
  { isStaff, isMine, hasHighlight, hasDates }: FactsFor,
): readonly KindField[] {
  const { title, amount, highlighted = [] } = kind.look;
  return kind.fields.filter((field) => {
    const { name, nameField } = field;
    if (IN_FULL.includes(field.kind)) return false;
    if (UNREADABLE.includes(field.kind) && !nameField) return false;
    if (field.kind === 'object' && !cityIn(valueOf(one, name))) return false;
    if (!isStaff && field.isInternal) return false;
    if (title.includes(name) || name === amount) return false;
    if (hasDates && field.kind === 'date') return false;
    if (isMine && field.isOwner) return false;
    if (
      hasHighlight &&
      (highlighted.includes(name) ||
        (nameField && highlighted.includes(nameField)))
    )
      return false;
    return isWorthSaying(field, valueOf(one, nameField ?? name), isStaff);
  });
}

/** Nobody but staff learns something from a zero or a no. */
function isWorthSaying(
  { kind }: KindField,
  value: unknown,
  isStaff = false,
): boolean {
  switch (kind) {
    case 'flag':
      return Boolean(value);
    case 'list':
      return Array.isArray(value) && value.length > 0;
    case 'number':
    case 'percentage':
    case 'rating':
      return isStaff ? isKnown(value) : Boolean(value);
    case 'money':
      return isStaff
        ? isKnown(value)
        : Boolean((value as { readonly amount: number } | undefined)?.amount);
    default:
      return isKnown(value);
  }
}

/** Of an address, or anything else with a city in it. */
export const cityIn = (value: unknown): string | undefined =>
  (value as { readonly city?: string } | undefined)?.city;

/** Who and what it is about, for the first cell of a row. */
export const aroundOf = (kind: Kind, isMine = false): readonly KindField[] =>
  kind.fields
    .filter(
      ({ nameField, isOwner }) =>
        nameField &&
        !kind.look.title.includes(nameField) &&
        !(isMine && isOwner),
    )
    .slice(0, 2);
