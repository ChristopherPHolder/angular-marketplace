import { KIND_LABELS, loadRecordSource } from './record-sources';

describe(loadRecordSource, () => {
  it('knows how to load and change every kind there is', async () => {
    const names = Object.keys(KIND_LABELS);

    const sources = await Promise.all(names.map(loadRecordSource));

    for (const [index, { loader, repository }] of sources.entries()) {
      expect(loader, names[index]).toBeTypeOf('function');
      expect(repository, names[index]).toBeTypeOf('function');
    }
  });

  it('says when there is no such kind', async () => {
    await expect(loadRecordSource('spaceship')).rejects.toThrow('spaceship');
  });
});
