import { readSourceConnection } from './read-source-connection';
import {
  sourceConnectionWords,
  selectSourceConnections,
} from './select-source-connections';
import type { SourceConnection } from './source-connection';

const sourceConnection: SourceConnection = {
  id: 'demo:1',
  status: 'setup',
  name: 'Our shop',
  source: 'commerce-platform',
  marketId: 'demo:1',
  marketName: 'Somebody',
  provides: ['listing'],
  address: 'https://shop.invalid/api',
  schedule: 'live',
  items: 10,
  successRate: 70,
  milliseconds: 40,
};

describe(readSourceConnection, () => {
  it('reads what we send, and nothing else', () => {
    expect(
      readSourceConnection({ ...sourceConnection, surprise: true }),
    ).toEqual(sourceConnection);
  });

  it('refuses it without name', () => {
    expect(
      readSourceConnection({ ...sourceConnection, name: undefined }),
    ).toBeUndefined();
    expect(
      readSourceConnection({ ...sourceConnection, status: 'made-up' }),
    ).toBeUndefined();
    expect(readSourceConnection('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(
      readSourceConnection({ ...sourceConnection, keyHint: Symbol() }),
    ).toEqual(sourceConnection);
  });
});

describe(selectSourceConnections, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...sourceConnection,
      id: `demo:${id}`,
    }));
    const all = [sourceConnection, ...others];

    expect(sourceConnectionWords(sourceConnection)).toContain('Our shop');
    expect(
      selectSourceConnections(all, { text: 'our', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectSourceConnections(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectSourceConnections(all, { text: 'zebra crossing' }).total).toBe(
      0,
    );
  });
});
