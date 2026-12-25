import { describeKind } from './describe-kind';
import { Thing } from './kind';
import {
  FactsFor,
  aroundOf,
  filtersOf,
  listedFacts,
  ordersOf,
} from './kind-lists';
import { waysToSeeMany, waysToSeeOne } from './kind-ways';

interface Visit extends Thing {
  readonly status: 'planned' | 'done';
  readonly name: string;
  readonly at: string;
  readonly userId: string;
  readonly userName: string;
  readonly price: { readonly amount: number; readonly currency: string };
  readonly guests: number;
  readonly room: 'large' | 'small';
  readonly remark?: string;
}

const VISIT_KIND = describeKind<Visit>({
  name: 'visit',
  plural: 'visits',
  label: 'Visit',
  labelMany: 'Visits',
  icon: 'gift',
  title: 'name',
  sort: '-at',
  search: ['name'],
  statuses: [
    { value: 'planned', label: 'Planned', tone: 'neutral', next: ['done'] },
    { value: 'done', label: 'Done', tone: 'success', next: [] },
  ],
  look: { amount: 'price', facts: ['at'], highlighted: ['room'] },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'at', label: 'When', kind: 'date' },
    {
      name: 'userId',
      label: 'Who',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'guests', label: 'Guests', kind: 'number' },
    {
      name: 'room',
      label: 'Room',
      kind: 'choice',
      options: [
        { value: 'large', label: 'Large', tone: 'neutral' },
        { value: 'small', label: 'Small', tone: 'neutral' },
      ],
    },
    {
      name: 'remark',
      label: 'Remark',
      kind: 'text',
      optional: true,
      isInternal: true,
    },
  ],
});

const visit: Visit = {
  id: 'demo:1',
  status: 'planned',
  name: 'Tour',
  at: '2026-03-09T12:00:00Z',
  userId: 'demo:2',
  userName: 'Ada Field',
  price: { amount: 12, currency: 'EUR' },
  guests: 0,
  room: 'large',
  remark: 'Arrives late',
};

it('offers to sort by the usual order first, and by numbers', () => {
  expect(ordersOf(VISIT_KIND)).toEqual([
    { value: '-at', label: 'Newest first' },
    { value: 'at', label: 'Oldest first' },
    { value: 'price', label: 'Cheapest first' },
    { value: '-guests', label: 'Guests: highest first' },
  ]);
});

it('doesn’t offer to filter by what a page is about', () => {
  const namesOf = (always?: Readonly<Record<string, string>>) =>
    filtersOf(VISIT_KIND, always).map(({ name }) => name);

  expect(namesOf()).toEqual(['status', 'room']);
  expect(namesOf({ status: 'done', room: 'small' })).toEqual([]);
});

describe(listedFacts, () => {
  const factsFor = (who: FactsFor) =>
    listedFacts(VISIT_KIND, visit, who).map(({ name }) => name);

  it('leaves out what the page says elsewhere, and what says nothing', () => {
    expect(factsFor({})).toEqual(['at', 'userId', 'room']);
    expect(factsFor({ hasHighlight: true, hasDates: true })).toEqual([
      'userId',
    ]);
  });

  it('tells staff everything, and people nothing about themselves', () => {
    expect(factsFor({ isStaff: true })).toEqual([
      'at',
      'userId',
      'guests',
      'room',
      'remark',
    ]);
    expect(factsFor({ isMine: true })).toEqual(['at', 'room']);
    expect(aroundOf(VISIT_KIND, true)).toEqual([]);
  });
});

it('offers only ways to look at things that make sense for them', () => {
  const many = waysToSeeMany(VISIT_KIND).map(({ name }) => name);
  expect(many).toContain('month');
  expect(many).not.toContain('plot');
  expect(many).not.toContain('wall');

  const bare = { ...VISIT_KIND, statuses: undefined, fields: [] };
  expect(waysToSeeMany(bare).map(({ name }) => name)).toEqual(['bulk']);
  expect(waysToSeeOne(bare).map(({ name }) => name)).toEqual(['print-sheet']);
});
