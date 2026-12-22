import { formatSourceId, groupBySource, parseSourceId } from './source-id';

describe(parseSourceId, () => {
  it('reads what formatSourceId writes, also with a colon in the id', () => {
    const id = { source: 'dealer-feed', id: 'urn:car:812' };

    expect(parseSourceId(formatSourceId(id))).toEqual(id);
  });

  it('refuses an id without a source', () => {
    expect(() => parseSourceId('812')).toThrow(`"812" doesn't name its source`);
  });
});

describe(groupBySource, () => {
  it('gives every source its own ids', () => {
    expect([...groupBySource(['demo:1', 'dealer-feed:1', 'demo:2'])]).toEqual([
      ['demo', ['1', '2']],
      ['dealer-feed', ['1']],
    ]);
  });
});
