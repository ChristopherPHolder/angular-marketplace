import { mergeTasks, readChecklists } from './checklist';

describe(mergeTasks, () => {
  it('follows the seller, and keeps what was done and added', () => {
    const tasks = mergeTasks(
      ['A level floor', 'A helper'],
      [
        { name: 'A helper', isDone: true },
        { name: 'A wider door', isDone: true },
        { name: 'Ask the landlord', isDone: false, isOwn: true },
      ],
    );

    expect(tasks).toEqual([
      { name: 'A level floor', isDone: false },
      { name: 'A helper', isDone: true },
      { name: 'Ask the landlord', isDone: false, isOwn: true },
    ]);
  });
});

describe(readChecklists, () => {
  it.each([undefined, null, 'soon', { tasks: [] }, [null, 3, { title: 'x' }]])(
    'finds nothing in %j',
    (stored) => {
      expect(readChecklists(stored)).toEqual([]);
    },
  );

  it('reads what it can of a list', () => {
    expect(
      readChecklists([
        {
          listingId: 'a:1',
          title: 'Kiln',
          tasks: [{ name: 'Power', isDone: true, isOwn: 'yes' }, { name: 4 }],
        },
      ]),
    ).toEqual([
      {
        listingId: 'a:1',
        title: 'Kiln',
        tasks: [{ name: 'Power', isDone: true }],
      },
    ]);
  });
});
