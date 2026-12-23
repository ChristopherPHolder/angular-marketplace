import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { SellingServer } from './selling-server';

describe(SellingServer, () => {
  it('asks the server of selling, in the market people are in', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideApiClientFake()],
    });
    const api = TestBed.inject(ApiClientFake)
      .onGet('markets/wheels/areas/selling/labels', ['one'])
      .onPost('markets/wheels/areas/selling/returns/demo:5/decision', 'done');
    const server = TestBed.inject(SellingServer);

    await expect(server.get('labels', { orders: 'demo:1' })).resolves.toEqual([
      'one',
    ]);
    await expect(
      server.post('returns/demo:5/decision', { kind: 'refund' }),
    ).resolves.toBe('done');
    expect(api.reads).toMatchObject([{ params: { orders: 'demo:1' } }]);
  });
});
