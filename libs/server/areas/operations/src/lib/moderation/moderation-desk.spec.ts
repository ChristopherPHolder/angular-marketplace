import { ModerationDesk } from './moderation-desk';

const DORA = { id: 'demo:dora', name: 'Dora' };
const HUGO = { id: 'demo:hugo', name: 'Hugo' };

describe(ModerationDesk, () => {
  it('knows who looks at what, one listing each', () => {
    const { desk } = createDesk();

    desk.look(DORA, 'demo:1');
    desk.look(HUGO, 'demo:2');
    desk.look(DORA, 'demo:3');

    expect(desk.seenBy(HUGO).looks).toEqual([
      { listingId: 'demo:3', personName: 'Dora', isMine: false },
      { listingId: 'demo:2', personName: 'Hugo', isMine: true },
    ]);
  });

  it('forgets people who closed their browser', () => {
    const { desk, wait } = createDesk();
    desk.look(DORA, 'demo:1');
    wait(60_000);
    desk.look(HUGO, 'demo:2');
    wait(60_000);

    expect(desk.seenBy(HUGO).looks).toMatchObject([{ listingId: 'demo:2' }]);
  });

  it('keeps the latest question about a listing', () => {
    const { desk } = createDesk();
    desk.ask(DORA, 'demo:1', 'Is this one real?');
    desk.ask(HUGO, 'demo:1', 'The stitching looks odd');

    expect(desk.seenBy(DORA).secondLooks).toMatchObject([
      { question: 'The stitching looks odd', isMine: false },
    ]);
  });

  function createDesk() {
    let now = Date.parse('2026-03-09T12:00:00Z');
    return {
      desk: new ModerationDesk(() => now),
      wait: (milliseconds: number) => (now += milliseconds),
    };
  }
});
