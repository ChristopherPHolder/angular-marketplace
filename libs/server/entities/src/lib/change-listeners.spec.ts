// @vitest-environment node
import { ChangeListeners, MOST_IN_A_ROW } from './change-listeners';
import { EntityChange } from './entity-routes';

const change = { kind: 'order' } as EntityChange;

describe(ChangeListeners, () => {
  it('tells the others when one of them fails', async () => {
    const { listeners, reported } = setUp();
    const heard: string[] = [];
    listeners.add(() => {
      throw new Error('Broken');
    });
    listeners.add(async ({ kind }) => void heard.push(kind));

    listeners.tell(change);

    await expect.poll(() => heard).toEqual(['order']);
    expect(reported).toEqual(['hearing a change']);
  });

  it('stops when changes lead to each other forever', async () => {
    const { listeners, reported } = setUp();
    let count = 0;
    listeners.add(async (one) => {
      count++;
      await Promise.resolve();
      listeners.tell(one);
    });

    listeners.tell(change);

    await expect.poll(() => reported).toEqual(['order']);
    expect(count).toBe(MOST_IN_A_ROW);
  });

  function setUp() {
    const reported: string[] = [];
    const listeners = new ChangeListeners((_error, what) =>
      reported.push(what),
    );
    return { listeners, reported };
  }
});
