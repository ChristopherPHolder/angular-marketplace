import { readSegment } from './read-segment';
import { segmentWords, selectSegments } from './select-segments';
import type { Segment } from './segment';

const segment: Segment = {
  id: 'demo:1',
  status: 'draft',
  name: 'Regulars',
  match: 'all',
  conditions: [{ fact: 'orders', compare: 'at-least', value: '3' }],
  size: 0,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readSegment, () => {
  it('reads what we send, and nothing else', () => {
    expect(readSegment({ ...segment, surprise: true })).toEqual(segment);
  });

  it('refuses it without name', () => {
    expect(readSegment({ ...segment, name: undefined })).toBeUndefined();
    expect(readSegment({ ...segment, status: 'made-up' })).toBeUndefined();
    expect(readSegment('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readSegment({ ...segment, description: Symbol() })).toEqual(segment);
  });
});

describe(selectSegments, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...segment, id: `demo:${id}` }));
    const all = [segment, ...others];

    expect(segmentWords(segment)).toContain('Regulars');
    expect(
      selectSegments(all, { text: 'regulars', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectSegments(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectSegments(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
