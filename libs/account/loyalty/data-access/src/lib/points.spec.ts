import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { signIn, signOut } from '@marketplace/core/session/testing';
import { Points } from './points';

const PATH = 'markets/wheels/areas/account/loyalty';

describe(Points, () => {
  it('asks only for somebody who is signed in, and forgets them', async () => {
    const { points, api } = createPoints();
    expect(points.current()).toBeUndefined();
    expect(api.reads).toEqual([]);

    signIn();
    await expect.poll(() => points.current()?.ledger.balance).toBe(300);

    signOut();
    await expect.poll(points.current).toBeUndefined();
  });

  it('knows right away what is left after taking something', async () => {
    const { points, api } = createPoints();
    api.onPost(`${PATH}/rewards/mug`, { ledger: { balance: 100 } });
    signIn();
    await expect.poll(points.current).toBeDefined();

    await points.take('mug');

    expect(points.current()?.ledger.balance).toBe(100);
  });

  function createPoints() {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideApiClientFake()],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(PATH, { ledger: { balance: 300 } });
    return { api, points: TestBed.inject(Points) };
  }
});
