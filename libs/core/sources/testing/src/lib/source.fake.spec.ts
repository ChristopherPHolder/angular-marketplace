import { SourceFake } from './source.fake';

describe(SourceFake, () => {
  it('answers with full ids until it breaks', async () => {
    const source = new SourceFake('demo', { 1: 'Comet' });

    expect(await source.load(['1', '2'])).toEqual([
      { id: 'demo:1', name: 'Comet' },
    ]);
    source.break();
    await expect(source.load(['1'])).rejects.toThrow('demo is down');
  });
});
