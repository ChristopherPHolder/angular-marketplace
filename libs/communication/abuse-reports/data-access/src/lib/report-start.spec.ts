import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { reportStart } from './report-start';

describe('reportStart', () => {
  it('opens the page about what was pressed', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });

    await TestBed.runInInjectionContext(() =>
      reportStart({ listingId: 'demo:4' }),
    );

    expect(TestBed.inject(Router).url).toBe(
      '/wheels/communication/abuse-reports?listingId=demo:4',
    );
  });
});
