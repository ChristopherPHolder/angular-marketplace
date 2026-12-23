import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBookingRepositoryFake } from '@marketplace/entities/booking/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { RentalStore } from './rental-store';

describe(RentalStore, () => {
  it('signs a check of one booking', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideBookingRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    const check = { moment: 'pickUp', marks: [], pictures: 2 } as const;

    await TestBed.inject(RentalStore).sign('demo:3', check);

    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([
      {
        path: 'markets/wheels/areas/services/rentals/demo:3/handover',
        body: check,
      },
    ]);
  });
});
