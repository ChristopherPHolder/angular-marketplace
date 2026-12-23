import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideQuoteRepositoryFake } from '@marketplace/entities/quote/testing';
import { InsuranceStore } from './insurance-store';

describe(InsuranceStore, () => {
  it('reports a damage and leaves what is paid to the insurance', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideQuoteRepositoryFake(),
      ],
    });
    const damage = {
      risk: 'Theft',
      happenedOn: '2026-03-01',
      cost: 600,
      text: 'From the yard',
    } as const;

    await TestBed.inject(InsuranceStore).report('demo:4', damage);

    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([
      {
        path: 'markets/wheels/areas/services/files/demo:4/damages',
        body: damage,
      },
    ]);
  });
});
