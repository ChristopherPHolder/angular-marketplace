import { OWN_RECORDS, isTheirs } from './own-records';

describe(isTheirs, () => {
  it('counts both sides of a conversation, and nobody else', () => {
    const conversations = OWN_RECORDS.find(
      ({ kind }) => kind === 'conversation',
    );
    const talk = { startedById: 'demo:1', withId: 'demo:2' };

    expect(
      ['demo:1', 'demo:2', 'demo:3'].map(
        (id) => conversations && isTheirs(conversations, talk, id),
      ),
    ).toEqual([true, true, false]);
  });
});
