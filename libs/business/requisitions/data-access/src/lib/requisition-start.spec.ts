import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { requisitionStart } from './requisition-start';

describe('requisitionStart', () => {
  it('opens the page about what was pressed', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });

    await TestBed.runInInjectionContext(() =>
      requisitionStart({ listingId: 'demo:4' }),
    );

    expect(TestBed.inject(Router).url).toBe(
      '/wheels/business/requisitions/ask-to-buy-something?listingId=demo:4',
    );
  });
});
