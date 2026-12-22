import { readGuide } from './read-guide';
import { guideWords, selectGuides } from './select-guides';
import type { Guide } from './guide';

const guide: Guide = {
  id: 'demo:1',
  status: 'draft',
  title: 'What to check before you buy',
  summary: 'Ten minutes that save you a lot of trouble.',
  sections: [
    {
      heading: 'Before you start',
      text: 'Take your time and write down what matters to you.',
    },
  ],
  topic: 'Buying',
  kind: 'article',
  authorName: 'Noor Vale',
  minutes: 2,
  views: 30,
};

describe(readGuide, () => {
  it('reads what we send, and nothing else', () => {
    expect(readGuide({ ...guide, surprise: true })).toEqual(guide);
  });

  it('refuses it without title', () => {
    expect(readGuide({ ...guide, title: undefined })).toBeUndefined();
    expect(readGuide({ ...guide, status: 'made-up' })).toBeUndefined();
    expect(readGuide('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readGuide({ ...guide, cover: Symbol() })).toEqual(guide);
  });
});

describe(selectGuides, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...guide, id: `demo:${id}` }));
    const all = [guide, ...others];

    expect(guideWords(guide)).toContain('What to check before you buy');
    expect(
      selectGuides(all, { text: 'what', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectGuides(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectGuides(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
