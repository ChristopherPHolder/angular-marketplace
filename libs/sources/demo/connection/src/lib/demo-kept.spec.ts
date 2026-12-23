import { memoryStorage } from '@marketplace/toolkit/storage';
import { DemoTable } from './demo-table';

const first = () => [{ id: 'demo:1', name: 'Lamp' }];

describe(DemoTable, () => {
  it('has what people changed, added and removed the next time too', () => {
    const saved = memoryStorage().records<{ id: string; name: string } | null>(
      'things',
    );
    const table = new DemoTable(first(), saved);
    const chair = table.put({ id: table.nextId(), name: 'Chair' });
    table.put({ id: table.nextId(), name: 'Desk' });
    table.delete('3');
    table.delete('demo:1');

    const after = new DemoTable(first(), saved);

    expect(after.all()).toEqual([chair]);
    expect(after.nextId()).toBe('demo:4');
  });
});
