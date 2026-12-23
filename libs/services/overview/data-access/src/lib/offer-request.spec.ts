import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { signIn } from '@marketplace/core/session/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { OfferRequest } from './offer-request';

describe(OfferRequest, () => {
  it('opens the offer it got', async () => {
    const { request, router } = await createRequest();
    signIn();

    await request.open('paperwork', { job: 'register' });

    expect(router.url).toBe('/wheels/services/overview/service-offer/demo:9');
  });

  it('lets somebody sign in first, and come back to their choice', async () => {
    const { request, router, api } = await createRequest();

    await request.open('paperwork', { job: 'register' });

    expect(router.parseUrl(router.url).queryParams).toEqual({
      returnTo: '/wheels/services/paperwork?job=register',
    });
    expect(api.writes).toEqual([]);
  });

  async function createRequest() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideQuoteRepositoryFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onPost(
      'markets/wheels/areas/services/offers/paperwork',
      quoteMother.build({ id: 'demo:9' }),
    );
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/wheels/services/paperwork?job=register');
    return { request: TestBed.inject(OfferRequest), router, api };
  }
});
