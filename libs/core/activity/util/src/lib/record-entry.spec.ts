import { RecordEntry, logOf, notesOf } from './record-entry';

const HISTORY: readonly RecordEntry[] = [
  {
    id: '3',
    at: '2026-03-03T09:00:00Z',
    kind: 'noted',
    side: 'seller',
    personName: 'Ida Fenwick',
    text: 'Prefers mornings',
    isMine: true,
  },
  {
    id: '2',
    at: '2026-03-02T09:00:00Z',
    kind: 'changed',
    side: 'staff',
    changes: [
      { field: 'price', from: 90, to: 75 },
      { field: 'revision', from: 1, to: 2 },
      { field: 'place', to: 'Eastmere' },
    ],
    isMine: false,
  },
  { id: '1', at: '2026-03-01T09:00:00Z', kind: 'created', isMine: false },
];

describe(logOf, () => {
  it('tells each change in the words of the page', () => {
    const labels: Record<string, string> = { price: 'Price', place: 'Place' };

    const log = logOf(HISTORY, {
      labelOf: (field) => labels[field],
      say: (field, value) => (field === 'price' ? `€${value}` : String(value)),
    });

    expect(log).toEqual([
      expect.objectContaining({ label: 'Price', from: '€90', to: '€75' }),
      expect.objectContaining({
        label: 'Place',
        from: undefined,
        to: 'Eastmere',
      }),
      expect.objectContaining({ label: 'Created', personName: undefined }),
    ]);
    expect(log[0].personName).toBe('The team');
  });
});

describe(notesOf, () => {
  it('has only what the own side wrote for itself', () => {
    expect(notesOf(HISTORY)).toEqual([
      {
        id: '3',
        at: '2026-03-03T09:00:00Z',
        personName: 'Ida Fenwick',
        text: 'Prefers mornings',
        isMine: true,
      },
    ]);
  });
});
