import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideQuoteRepositoryFake } from '@marketplace/entities/quote/testing';
import { ServiceDesk } from './service-desk';

describe(ServiceDesk, () => {
  it('asks for an offer with what was chosen, and no price', async () => {
    const { desk, api } = createDesk();

    await desk.ask('paperwork', { job: 'register' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/areas/services/offers/paperwork',
        body: { choice: { job: 'register' }, listingId: 'demo:7' },
      },
    ]);
  });

  it('loads what stands behind an offer', async () => {
    const { desk, api } = createDesk();
    api.onGet('markets/wheels/areas/services/files/demo:3', {
      choice: { job: 'register' },
    });

    const file = TestBed.runInInjectionContext(() =>
      desk.file<{ choice: { job: string } }>(() => 'demo:3'),
    );

    await expect.poll(() => file.value()?.choice.job).toBe('register');
  });

  function createDesk() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideQuoteRepositoryFake(),
      ],
    });
    return {
      desk: TestBed.inject(ServiceDesk),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
