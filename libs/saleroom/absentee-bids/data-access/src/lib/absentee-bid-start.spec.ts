import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { absenteeBidStart } from './absentee-bid-start';

describe('absenteeBidStart', () => {
  it('opens the page about what was pressed', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });

    await TestBed.runInInjectionContext(() =>
      absenteeBidStart({ listingId: 'demo:4' }),
    );

    expect(TestBed.inject(Router).url).toBe(
      '/wheels/saleroom/absentee-bids/leave-a-bid?listingId=demo:4',
    );
  });
});
