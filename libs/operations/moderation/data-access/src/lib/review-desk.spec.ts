import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { provideModerationFakes } from '@marketplace/operations/moderation/testing';
import { Desk } from '@marketplace/operations/moderation/util';
import { ReviewDesk } from './review-desk';

const LOOKS = 'markets/wheels/areas/operations/moderation/looks';
const DESK: Desk = {
  looks: [{ listingId: 'demo:2', personName: 'Dora', isMine: false }],
  secondLooks: [],
};

describe(ReviewDesk, () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('says what is open, again and again, and goes when it closes', async () => {
    const { desk, api } = createDesk();
    const open = signal<string | undefined>('demo:1');

    TestBed.runInInjectionContext(() => desk.follow(open));
    await vi.advanceTimersByTimeAsync(31_000);
    expect(desk.desk()).toEqual(DESK);
    expect(api.writes.map(({ path }) => path)).toEqual([
      `${LOOKS}/demo%3A1`,
      `${LOOKS}/demo%3A1`,
    ]);

    TestBed.resetTestingModule();
    expect(api.writes.at(-1)).toMatchObject({ method: 'DELETE', path: LOOKS });
  });

  it('only watches where somebody may not decide', async () => {
    const { desk, api } = createDesk(['operations.moderation.view']);

    TestBed.runInInjectionContext(() => desk.follow(signal('demo:1')));
    await vi.advanceTimersByTimeAsync(0);

    expect(desk.desk()).toEqual(DESK);
    expect(api.writes).toEqual([]);
  });

  function createDesk(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [
        ReviewDesk,
        provideModerationFakes({
          desk: DESK,
          ...(permissions && { permissions }),
        }),
      ],
    });
    return {
      desk: TestBed.inject(ReviewDesk),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
