/**
 * What is special about each of them, like ../entities/rules.mjs.
 *
 * `<entity>Problem()` says why something can't be like it is, in words for people, or
 * nothing when it can. Forms ask it before they send, and whoever keeps it asks again.
 */
import { COMPANY_STOCK_RULES } from './stock-rules.mjs';

export const COMPANY_RULES = {
  task: {
    exports: ['isTaskOverdue', 'taskProblem', 'taskProgress'],
    code: `
/** From 0 to 100. A task without steps is done or it isn't. */
export function taskProgress({ steps, status }: Pick<Task, 'steps' | 'status'>): number {
  if (status === 'done') return 100;
  if (!steps.length) return 0;
  return Math.round((steps.filter(({ done }) => done).length / steps.length) * 100);
}

export function isTaskOverdue(task: Pick<Task, 'dueAt' | 'status'>, now = new Date()): boolean {
  return isTaskOpen(task) && Date.parse(task.dueAt) < now.getTime();
}

/** Why it can't be like this. */
export function taskProblem({ status, assigneeId, steps }: Task): string | undefined {
  if (status === 'doing' && !assigneeId) return 'Say who does it first';
  if (status === 'done' && steps.some(({ done }) => !done)) return 'There are steps left to do';
  return undefined;
}`,
    tests: `
  it('is only done once every step is', () => {
    const steps = [{ text: 'Fetch it', done: true }, { text: 'Pack it', done: false }];

    expect(taskProgress(create({ steps }))).toBe(50);
    expect(taskProblem(create({ steps, status: 'done' }))).toBe('There are steps left to do');
    expect(taskProblem(create({ steps: steps.slice(0, 1), status: 'done' }))).toBeUndefined();
  });

  it('needs somebody before it starts', () => {
    expect(taskProblem(create({ status: 'doing' }))).toBe('Say who does it first');
    expect(taskProblem(create({ status: 'doing', assigneeId: 'demo:3' }))).toBeUndefined();
  });

  it('is late only while there is something to do', () => {
    const later = new Date('2026-03-10T12:00:00Z');

    expect(isTaskOverdue(create(), later)).toBe(true);
    expect(isTaskOverdue(create({ status: 'done' }), later)).toBe(false);
  });`,
  },

  item: {
    exports: [
      'isBarcodeValid',
      'itemCompleteness',
      'itemProblem',
      'missingItemDetails',
    ],
    code: `
type Described = Pick<Item, 'description' | 'pictures' | 'barcode' | 'brand' | 'weight'>;

/** What people would look for and not find. */
export function missingItemDetails({ description, pictures, barcode, brand, weight }: Described): readonly string[] {
  return [
    description?.trim() ? '' : 'A description',
    pictures.length ? '' : 'A picture',
    barcode ? '' : 'A barcode',
    brand ? '' : 'A brand',
    weight ? '' : 'The weight',
  ].filter(Boolean);
}

/** From 0 to 100. */
export function itemCompleteness(item: Described): number {
  return Math.round((1 - missingItemDetails(item).length / 5) * 100);
}

/** With 8, 12, 13 or 14 digits, of which the last one follows from the others. */
export function isBarcodeValid(barcode: string): boolean {
  if (!/^(\\d{8}|\\d{12,14})$/.test(barcode)) return false;
  const sum = [...barcode]
    .reverse()
    .reduce((all, digit, index) => all + Number(digit) * (index % 2 ? 3 : 1), 0);
  return sum % 10 === 0;
}

/** Why it can't be like this. */
export function itemProblem(item: Item): string | undefined {
  const { barcode, price, status } = item;
  if (barcode && !isBarcodeValid(barcode)) return 'This isn’t a barcode';
  if (price.amount < 0) return 'A price can’t be below zero';
  if (status === 'approved' && missingItemDetails(item).includes('A description')) {
    return 'Nobody can approve it without a description';
  }
  return undefined;
}`,
    tests: `
  it('says what is missing', () => {
    const known = create({ description: 'It glows.', brand: 'Velmora', barcode: '2000000010014', weight: 400 });

    expect(missingItemDetails(create({ description: ' ' }))).toContain('A description');
    expect(missingItemDetails({ ...known, pictures: [] })).toEqual(['A picture']);
    expect(itemCompleteness({ ...known, pictures: [] })).toBe(80);
  });

  it('checks the last digit of a barcode', () => {
    expect(isBarcodeValid('2000000010014')).toBe(true);
    expect(isBarcodeValid('2000000010015')).toBe(false);
    expect(isBarcodeValid('20000')).toBe(false);
  });

  it('is only approved when people can read what it is', () => {
    expect(itemProblem(create({ status: 'approved' }))).toBe('Nobody can approve it without a description');
    expect(itemProblem(create({ status: 'approved', description: 'It glows.' }))).toBeUndefined();
    expect(itemProblem(create({ barcode: '123' }))).toBe('This isn’t a barcode');
  });`,
  },

  store: {
    imports: `import { dayAt, isDay, isOpenAt, openingHoursOverlap } from '@marketplace/toolkit/dates';`,
    types: ['StoreClosure'],
    exports: ['isStoreOpenAt', 'storeClosureAt', 'storeProblem'],
    code: `
/** Why it is closed that day although it usually isn't, such as a holiday. */
export function storeClosureAt(
  { closures, timeZone }: Pick<Store, 'closures' | 'timeZone'>,
  moment = new Date(),
): StoreClosure | undefined {
  const day = dayAt(moment, timeZone);
  return closures.find(({ from, until = from }) => from <= day && day <= until);
}

export function isStoreOpenAt(
  store: Pick<Store, 'status' | 'hours' | 'closures' | 'timeZone'>,
  moment = new Date(),
): boolean {
  return store.status === 'open' && !storeClosureAt(store, moment) && isOpenAt(store.hours, moment, store.timeZone);
}

/** Why it can't be like this. */
export function storeProblem({ hours, closures, status }: Store): string | undefined {
  if (hours.some(({ weekday }) => !Number.isInteger(weekday) || weekday < 1 || weekday > 7)) return 'A week has seven days';
  if (hours.some((one, index) => hours.slice(index + 1).some((other) => openingHoursOverlap(one, other)))) {
    return 'It is open twice at the same time';
  }
  if (closures.some(({ from, until = from }) => !isDay(from) || !isDay(until))) return 'That isn’t a day';
  if (closures.some(({ from, until = from }) => until < from)) return 'It can’t end before it starts';
  if (status === 'open' && !hours.length) return 'Say when it is open first';
  return undefined;
}`,
    tests: `
  const monday = { weekday: 1, opens: '09:00', closes: '18:00' };
  const place = create({ status: 'open', timeZone: 'Europe/Vienna', hours: [monday], closures: [] });

  it('is open during its hours, on its own clock', () => {
    expect(isStoreOpenAt(place, new Date('2026-03-09T08:00:00Z'))).toBe(true);
    expect(isStoreOpenAt(place, new Date('2026-03-09T17:30:00Z'))).toBe(false);
    expect(isStoreOpenAt(place, new Date('2026-03-10T12:00:00Z'))).toBe(false);
    expect(isStoreOpenAt({ ...place, status: 'on-a-break' }, new Date('2026-03-09T12:00:00Z'))).toBe(false);
  });

  it('is closed on some other days', () => {
    const holidays = { from: '2026-03-08', until: '2026-03-09', reason: 'Holidays' };
    const closed = { ...place, closures: [holidays] };

    expect(isStoreOpenAt(closed, new Date('2026-03-09T12:00:00Z'))).toBe(false);
    expect(storeClosureAt(closed, new Date('2026-03-09T12:00:00Z'))).toEqual(holidays);
    // Midnight has passed there already.
    expect(storeClosureAt(closed, new Date('2026-03-09T23:30:00Z'))).toBeUndefined();
    expect(storeClosureAt({ ...closed, closures: [{ ...holidays, until: undefined }] }, new Date('2026-03-09T12:00:00Z'))).toBeUndefined();
  });

  it('has hours that make sense', () => {
    expect(storeProblem({ ...place, hours: [] })).toBe('Say when it is open first');
    expect(storeProblem({ ...place, hours: [monday, { ...monday, opens: '17:00', closes: '20:00' }] })).toBe('It is open twice at the same time');
    expect(storeProblem({ ...place, hours: [{ ...monday, weekday: 8 }] })).toBe('A week has seven days');
    expect(storeProblem({ ...place, closures: [{ from: '2026-03-09', until: '2026-03-08', reason: 'Holidays' }] })).toBe('It can’t end before it starts');
    expect(storeProblem({ ...place, closures: [{ from: 'soon', reason: 'Holidays' }] })).toBe('That isn’t a day');
    expect(storeProblem(place)).toBeUndefined();
  });`,
  },

  segment: {
    types: ['SegmentCondition'],
    exports: [
      'isInSegment',
      'SEGMENT_COMPARISONS',
      'SEGMENT_FACTS',
      'segmentGrowth',
      'segmentProblem',
    ],
    code: `
/** What we know about somebody, for deciding whether they belong to it. */
export interface SegmentFacts {
  readonly orders: number;
  /** In the money of the market. */
  readonly spent: number;
  /** Missing for whoever never ordered anything. */
  readonly daysSinceOrder?: number;
  readonly city: string;
  readonly role: string;
}

/** What a condition can ask about. The words are on the form that builds one. */
export const SEGMENT_FACTS: readonly { readonly value: keyof SegmentFacts; readonly label: string; readonly isNumber: boolean }[] = [
  { value: 'orders', label: 'Orders', isNumber: true },
  { value: 'spent', label: 'Spent so far', isNumber: true },
  { value: 'daysSinceOrder', label: 'Days since the last order', isNumber: true },
  { value: 'city', label: 'City', isNumber: false },
  { value: 'role', label: 'Role', isNumber: false },
];

export const SEGMENT_COMPARISONS: readonly { readonly value: string; readonly label: string; readonly forNumbers: boolean }[] = [
  { value: 'at-least', label: 'At least', forNumbers: true },
  { value: 'at-most', label: 'At most', forNumbers: true },
  { value: 'is', label: 'Is', forNumbers: false },
  { value: 'is-not', label: 'Is not', forNumbers: false },
];

function meets(facts: SegmentFacts, { fact, compare, value }: SegmentCondition): boolean {
  const known = facts[fact as keyof SegmentFacts];
  if (known === undefined) return false;
  if (compare === 'at-least') return Number(known) >= Number(value);
  if (compare === 'at-most') return Number(known) <= Number(value);
  const isSame = String(known).toLowerCase() === value.trim().toLowerCase();
  return compare === 'is' ? isSame : compare === 'is-not' && !isSame;
}

/** Without a condition nobody belongs to it, so a new one never writes to everybody. */
export function isInSegment({ match, conditions }: Pick<Segment, 'match' | 'conditions'>, facts: SegmentFacts): boolean {
  if (!conditions.length) return false;
  return match === 'all'
    ? conditions.every((one) => meets(facts, one))
    : conditions.some((one) => meets(facts, one));
}

/** How many more people than a month ago, or fewer. */
export function segmentGrowth({ size, sizeBefore = size }: Pick<Segment, 'size' | 'sizeBefore'>): number {
  return size - sizeBefore;
}

/** Why it can't be like this. */
export function segmentProblem({ status, conditions }: Pick<Segment, 'status' | 'conditions'>): string | undefined {
  if (status === 'active' && !conditions.length) return 'Say who belongs to it first';
  for (const { fact, compare, value } of conditions) {
    const asked = SEGMENT_FACTS.find((one) => one.value === fact);
    const how = SEGMENT_COMPARISONS.find((one) => one.value === compare);
    if (!asked || !how || asked.isNumber !== how.forNumbers) return 'One of the conditions makes no sense';
    if (!value.trim() || (asked.isNumber && !Number.isFinite(Number(value)))) return 'One of the conditions has no value';
  }
  return undefined;
}`,
    tests: `
  const regular = { orders: 6, spent: 900, daysSinceOrder: 12, city: 'Eastmere', role: 'member' };
  const often = { fact: 'orders', compare: 'at-least', value: '5' };
  const elsewhere = { fact: 'city', compare: 'is-not', value: 'eastmere' };

  it('finds who meets the conditions', () => {
    expect(isInSegment({ match: 'all', conditions: [often] }, regular)).toBe(true);
    expect(isInSegment({ match: 'all', conditions: [often, elsewhere] }, regular)).toBe(false);
    expect(isInSegment({ match: 'any', conditions: [often, elsewhere] }, regular)).toBe(true);
    expect(isInSegment({ match: 'all', conditions: [{ fact: 'spent', compare: 'at-most', value: '900' }] }, regular)).toBe(true);
  });

  it('holds nobody without a condition, or when we don’t know', () => {
    const quiet = { fact: 'daysSinceOrder', compare: 'at-least', value: '90' };

    expect(isInSegment({ match: 'all', conditions: [] }, regular)).toBe(false);
    expect(isInSegment({ match: 'all', conditions: [quiet] }, { ...regular, daysSinceOrder: undefined })).toBe(false);
  });

  it('only asks what can be answered', () => {
    expect(segmentProblem({ status: 'draft', conditions: [] })).toBeUndefined();
    expect(segmentProblem({ status: 'active', conditions: [] })).toBe('Say who belongs to it first');
    expect(segmentProblem({ status: 'draft', conditions: [{ ...often, fact: 'shoe size' }] })).toBe('One of the conditions makes no sense');
    expect(segmentProblem({ status: 'draft', conditions: [{ ...often, compare: 'is' }] })).toBe('One of the conditions makes no sense');
    expect(segmentProblem({ status: 'draft', conditions: [{ ...often, value: 'many' }] })).toBe('One of the conditions has no value');
    expect(segmentProblem({ status: 'active', conditions: [often, elsewhere] })).toBeUndefined();
  });

  it('grows and shrinks', () => {
    expect(segmentGrowth(create({ size: 12, sizeBefore: 15 }))).toBe(-3);
    expect(segmentGrowth(create({ size: 12, sizeBefore: undefined }))).toBe(0);
  });`,
  },

  ...COMPANY_STOCK_RULES,
};
