import { describeKind } from './describe-kind';
import { Thing } from './kind';
import {
  answersOf,
  askedFields,
  changesFrom,
  draftFrom,
  stepsFor,
} from './kind-drafts';

interface Loan extends Thing {
  readonly thing: string;
  readonly why?: string;
  readonly listingId: string;
  readonly userId: string;
  readonly deposit: { readonly amount: number; readonly currency: string };
  readonly until: string;
  readonly insured: boolean;
  readonly count: number;
  readonly keptBy: string;
}

const LOAN_KIND = describeKind<Loan>({
  name: 'loan',
  plural: 'loans',
  label: 'Loan',
  labelMany: 'Loans',
  icon: 'gift',
  title: 'thing',
  sort: 'until',
  search: ['thing'],
  look: { facts: [] },
  fields: [
    { name: 'thing', label: 'Thing', kind: 'text' },
    { name: 'why', label: 'Why', kind: 'long-text', optional: true },
    { name: 'listingId', label: 'What', kind: 'reference', to: 'listing' },
    {
      name: 'userId',
      label: 'Who',
      kind: 'reference',
      to: 'user',
      isOwner: true,
    },
    { name: 'deposit', label: 'Deposit', kind: 'money' },
    { name: 'until', label: 'Until', kind: 'date' },
    { name: 'insured', label: 'Insured', kind: 'flag' },
    { name: 'count', label: 'How many', kind: 'number' },
    { name: 'keptBy', label: 'Kept by', kind: 'text', system: true },
  ],
});

const loan: Loan = {
  id: 'demo:1',
  thing: 'Drill',
  listingId: 'demo:4',
  userId: 'demo:2',
  deposit: { amount: 50, currency: 'SEK' },
  until: '2026-04-01T09:00:00.000Z',
  insured: true,
  count: 1,
  keptBy: 'Milo',
};

it('asks only for what somebody can know', () => {
  expect(askedFields(LOAN_KIND).map(({ name }) => name)).toEqual([
    'thing',
    'why',
    'deposit',
    'until',
    'insured',
    'count',
  ]);
});

describe(stepsFor, () => {
  it('puts what belongs together on one page', () => {
    expect(
      stepsFor(LOAN_KIND).map(({ name, schema }) => [
        name,
        schema.fields.map((field) => field.name),
      ]),
    ).toEqual([
      ['In a few words', ['thing', 'why']],
      ['The details', ['insured', 'count']],
      ['Money and dates', ['deposit', 'until']],
    ]);
  });

  it('needs no steps for a few questions', () => {
    const few = { ...LOAN_KIND, fields: LOAN_KIND.fields.slice(0, 2) };

    expect(stepsFor(few)).toHaveLength(1);
  });
});

describe(draftFrom, () => {
  it('adds what the page knows to what somebody filled in', () => {
    const values = {
      thing: 'Ladder',
      deposit: 20,
      until: '2026-05-01',
      insured: false,
      count: 2,
    };

    expect(
      draftFrom(LOAN_KIND, values, {
        personId: 'demo:9',
        currency: 'EUR',
        about: { listing: 'demo:7' },
      }),
    ).toMatchObject({
      thing: 'Ladder',
      why: undefined,
      listingId: 'demo:7',
      userId: 'demo:9',
      deposit: { amount: 20, currency: 'EUR' },
      insured: false,
      count: 2,
    });
  });
});

describe(changesFrom, () => {
  it('gives back what a form started with when nobody changed anything', () => {
    const answers = answersOf(LOAN_KIND, loan);
    expect(answers).toMatchObject({ deposit: 50, until: '2026-04-01' });

    expect(changesFrom(LOAN_KIND, answers, loan)).toMatchObject({
      thing: 'Drill',
      // In its own currency, whatever the market has.
      deposit: { amount: 50, currency: 'SEK' },
      insured: true,
      count: 1,
    });
  });
});
