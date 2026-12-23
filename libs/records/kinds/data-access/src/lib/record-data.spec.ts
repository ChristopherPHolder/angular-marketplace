import { KIND_LABELS, loadRecordData } from './record-data';

describe(loadRecordData, () => {
  it.each(Object.keys(KIND_LABELS))(
    'knows the words behind every choice in the columns of %s',
    async (kind) => {
      const { columns, choices } = await loadRecordData(kind);

      for (const { name, kind: written } of columns) {
        if (written === 'choice' || written === 'status') {
          expect(choices[name]?.length).toBeGreaterThan(0);
        }
      }
    },
  );

  it('says when there is no such kind', async () => {
    await expect(loadRecordData('spaceship')).rejects.toThrow('spaceship');
  });
});
