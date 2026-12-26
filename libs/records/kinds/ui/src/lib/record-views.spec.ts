import { KIND_LABELS } from '@marketplace/records/kinds/data-access';
import { loadRecordViews } from './record-views';

describe(loadRecordViews, () => {
  it('has every kind there is, by its own name', async () => {
    const names = Object.keys(KIND_LABELS);

    const all = await Promise.all(names.map(loadRecordViews));

    expect(all.map(({ kind }) => kind.name)).toEqual(names);
  });

  it('says when there is no such kind', async () => {
    await expect(loadRecordViews('spaceship')).rejects.toThrow('spaceship');
  });
});
