import { readRecall } from './read-recall';
import { recallWords, selectRecalls } from './select-recalls';
import type { Recall } from './recall';

const recall: Recall = {
  id: 'demo:1',
  status: 'draft',
  title: 'Loose handle on a pan',
  number: 'R-401',
  itemId: 'demo:1',
  itemName: 'Somebody',
  risk: 'low',
  reason: 'A screw can come loose.',
  remedy: 'refund',
  batches: ['B-26-04'],
  sold: 10,
  returned: 0,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
};

describe(readRecall, () => {
  it('reads what we send, and nothing else', () => {
    expect(readRecall({ ...recall, surprise: true })).toEqual(recall);
  });

  it('refuses it without title', () => {
    expect(readRecall({ ...recall, title: undefined })).toBeUndefined();
    expect(readRecall({ ...recall, status: 'made-up' })).toBeUndefined();
    expect(readRecall('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readRecall({ ...recall, instructions: Symbol() })).toEqual(recall);
  });
});

describe(selectRecalls, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...recall, id: `demo:${id}` }));
    const all = [recall, ...others];

    expect(recallWords(recall)).toContain('Loose handle on a pan');
    expect(
      selectRecalls(all, { text: 'loose', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectRecalls(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectRecalls(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
