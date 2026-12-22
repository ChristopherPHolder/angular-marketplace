import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoConnection } from './demo-connection';

const homes = mergeConfiguration({ market: 'homes', currency: 'CHF' });

describe(createDemoConnection, () => {
  it('knows the new name of something that was renamed', () => {
    const demo = createDemoConnection({ now: fixedClock().now }).market(homes);
    const table = demo.table(
      'user',
      ({ name }: { id: string; name: string }) => name,
      () => [{ id: 'demo:1', name: 'Ada Field' }],
    );

    table.put({ id: 'demo:1', name: 'Ada Marsh' });

    expect(demo.nameOf('user', 'demo:1')).toBe('Ada Marsh');
    expect(demo.nameOf('user', 'demo:2')).toBe('Milo Brandt');
    expect(demo.nameOf('user', 'elsewhere:9')).toBe('elsewhere:9');
  });

  it('shares what is in a market with whoever names it, and with nobody else', () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const fill = () => [{ id: 'demo:1', name: 'Ada Field' }];
    const nameOf = ({ name }: { id: string; name: string }) => name;

    connection.market(homes).table('user', nameOf, fill).delete('1');

    expect(
      connection
        .market({ ...homes })
        .table('user', nameOf, fill)
        .all(),
    ).toEqual([]);
    expect(
      connection
        .market({ ...homes, market: 'pier' })
        .table('user', nameOf, fill)
        .all(),
    ).toHaveLength(1);
  });

  it('counts on from what is there', () => {
    const table = createDemoConnection()
      .market(homes)
      .table(
        'user',
        ({ id }) => id,
        () => [{ id: 'demo:1' }],
      );

    table.put({ id: table.nextId() });

    expect(table.all()).toEqual([{ id: 'demo:1' }, { id: 'demo:2' }]);
    expect(table.get('2')).toBe(table.get('demo:2'));
  });

  it('writes money without halves of a cent', () => {
    expect(createDemoConnection().market(homes).money(5.905)).toEqual({
      amount: 5.91,
      currency: 'CHF',
    });
  });
});
