import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { MeasurementsStore } from './measurements-store';

describe(MeasurementsStore, () => {
  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('call-back', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'product/measurements/call-back',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MeasurementsStore),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
