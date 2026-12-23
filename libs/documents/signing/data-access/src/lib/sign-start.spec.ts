import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { signStart } from './sign-start';

describe('signStart', () => {
  it('opens the page about what was pressed', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });

    await TestBed.runInInjectionContext(() =>
      signStart({ listingId: 'demo:4' }),
    );

    expect(TestBed.inject(Router).url).toBe(
      '/wheels/documents/signing?listingId=demo:4',
    );
  });
});
