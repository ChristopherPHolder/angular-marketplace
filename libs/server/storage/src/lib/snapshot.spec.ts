import { memoryDatabase } from './records-database';
import { Snapshot } from './snapshot';

describe(Snapshot, () => {
  it('notes the names nobody has read yet, and knows them after they were read', async () => {
    const database = memoryDatabase();
    await database.write([{ name: 'boats', key: 'a', value: '"Alba"' }]);
    const snapshot = new Snapshot();

    const first = snapshot.attempt();
    expect(first.records('boats').get('a')).toBeUndefined();
    expect(first.missed).toEqual(['boats']);

    const wanted = { names: first.missed };
    snapshot.take(wanted, await database.read(wanted));
    const again = snapshot.attempt();
    expect(again.records('boats').get('a')).toBe('Alba');
    expect(again.missed).toEqual([]);
  });

  it('knows that a name is empty when everything that starts like it was read', () => {
    const snapshot = new Snapshot();
    snapshot.take({ startingWith: ['boats/'] }, []);

    const attempt = snapshot.attempt();
    expect(attempt.records('boats/orders').entries()).toEqual([]);
    expect(attempt.records('cars/orders').entries()).toEqual([]);
    expect(attempt.missed).toEqual(['cars/orders']);
  });

  it('keeps what one attempt wrote away from the next', () => {
    const snapshot = new Snapshot();
    snapshot.take({ names: ['boats'] }, [
      { name: 'boats', key: 'a', value: '"Alba"' },
    ]);
    const first = snapshot.attempt();
    first.records('boats').set('b', 'Brisa');
    first.records('boats').delete('a');

    expect(first.changes).toEqual([
      { name: 'boats', key: 'b', value: '"Brisa"' },
      { name: 'boats', key: 'a', value: undefined },
    ]);
    expect(snapshot.attempt().records('boats').entries()).toEqual([
      ['a', 'Alba'],
    ]);
  });

  it('writes a key once when it was set several times in a row', () => {
    const snapshot = new Snapshot();
    snapshot.take({ names: ['boats'] }, []);
    const attempt = snapshot.attempt();
    attempt.records('boats').set('a', 1);
    attempt.records('boats').set('a', 2);

    expect(attempt.changes).toEqual([{ name: 'boats', key: 'a', value: '2' }]);
  });

  it('needs to read nothing for what is only written', () => {
    const attempt = new Snapshot().attempt();
    attempt.records('files/new').set('0', 'abc');

    expect(attempt.missed).toEqual([]);
    expect(attempt.changes).toHaveLength(1);

    // Whoever looks at it afterwards needs the rest too.
    attempt.records('files/new').entries();
    expect(attempt.missed).toEqual(['files/new']);
  });
});
