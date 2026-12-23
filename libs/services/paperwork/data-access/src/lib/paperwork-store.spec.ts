import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideQuoteRepositoryFake } from '@marketplace/entities/quote/testing';
import { PaperworkStore } from './paperwork-store';

describe(PaperworkStore, () => {
  it('sends which paper it is and what the file is called, not the file', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideQuoteRepositoryFake(),
        provideRouter([]),
      ],
    });
    const store = TestBed.inject(PaperworkStore);

    await store.handIn(
      'demo:8',
      'Your identity card',
      new File(['secret'], 'card.pdf'),
    );

    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([
      {
        path: 'markets/wheels/areas/services/files/demo:8/papers',
        body: { paper: 'Your identity card', file: 'card.pdf' },
      },
    ]);
  });
});
